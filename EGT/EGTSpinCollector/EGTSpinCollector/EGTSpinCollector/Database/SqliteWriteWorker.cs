using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Data.SqlClient;
using System.Data.SQLite;
using Akka.Actor;
using Akka.Configuration;

namespace EGTSpinCollector.Database
{
    public class SqliteWriteWorker : ReceiveActor
    {
        private string _connectionString = "";
        protected readonly NLog.Logger _logger;

        private Config _config = null;
        private string _gameName = "";
        private double _minOdd = 0;
        private ICancelable _schedulerCancel = null;
        private int _maxSpinCount = 0;
        private int _insertedCount = 0;
        private int _freespinCount = 0;

        public SqliteWriteWorker(Config config)
        {
            _logger = NLog.LogManager.GetCurrentClassLogger();

            _config = config;
            _gameName = config.GetString("gameName");
            _minOdd = config.GetDouble("minOdd");
            _maxSpinCount = config.GetInt("maxSpinCount");

            ReceiveAsync<string>(ProcessCommand);
        }

        protected override void PreStart()
        {
            if(_schedulerCancel != null)
                _schedulerCancel.Cancel();

            _schedulerCancel = Context.System.Scheduler.ScheduleTellOnceCancelable(1000, Self, "initialize", ActorRefs.NoSender);
        }

        public static Props Props(Config config)
        {
            return Akka.Actor.Props.Create(() => new SqliteWriteWorker(config));
        }

        private async Task ProcessCommand(string command)
        {
            switch(command)
            {
                case "initialize":
                    await Initialize();
                    await CreateGameTable();
                    _schedulerCancel = Context.System.Scheduler.ScheduleTellOnceCancelable(1000, Self, "write", ActorRefs.NoSender);
                    break;
                case "write":
                    try
                    {
                        using(SQLiteConnection connection = new SQLiteConnection(_connectionString))
                        {
                            int insertedCount = await WriteSpinData();
                            if (insertedCount > 0)
                                _insertedCount += insertedCount;
                            if (_insertedCount >= _maxSpinCount)
                            {
                                Context.ActorSelection("akka://FetchData/user/bootstrap").Tell("terminateService");
                                break;
                            }
                        }
                    }
                    catch(Exception e)
                    {
                        _logger.Error($"[Error occured duing in Write SpinData]: {e.ToString()}");
                    }
                    _schedulerCancel = Context.System.Scheduler.ScheduleTellOnceCancelable(1000, Self, "write", ActorRefs.NoSender);
                    break;
                case "flush":
                    if(_schedulerCancel != null)
                        _schedulerCancel.Cancel();

                    if (_insertedCount >= _maxSpinCount)
                        break;

                    _logger.Info("Flush Started");

                    do
                    {
                        using (SQLiteConnection connection = new SQLiteConnection(_connectionString))
                        {
                            await connection.OpenAsync();
                            int insertedCount = await WriteSpinData();

                            _logger.Info($"report updated at {0}, count: {1}", DateTime.Now, insertedCount);
                            if (insertedCount == 0)
                                break;
                            _insertedCount += insertedCount;
                            if(_insertedCount >= _maxSpinCount)
                            {
                                Context.ActorSelection("akka://FetchData/user/bootstrap").Tell("terminateService");
                                break;
                            }
                        }
                    } while (true);

                    _logger.Info("Flush Ended");
                    break;
            }
        }

        public async Task Initialize()
        {
            try
            {
                string appPath = Path.GetDirectoryName(AppDomain.CurrentDomain.BaseDirectory);
                string strFilePath = Path.Combine(appPath, string.Format("{0}.db", _gameName));

                if(!File.Exists(strFilePath))
                    SQLiteConnection.CreateFile(strFilePath);

                _connectionString = @"Data Source=" + strFilePath;
                SQLiteConnection connection = new SQLiteConnection(_connectionString);
                await connection.OpenAsync();
            }
            catch (Exception e)
            {
                _logger.Error($"[Initialize Error]: {e.ToString()}");
            }
        }

        public async Task<int> WriteSpinData()
        {
            List<SpinData> spinDataItems = null;
            try
            {
                spinDataItems = await Context.Parent.Ask<List<SpinData>>("PopSpinDataItems", TimeSpan.FromSeconds(5));
                if (spinDataItems == null)
                    return 0;
                using (SQLiteConnection connection = new SQLiteConnection(_connectionString))
                {
                    await connection.OpenAsync();
                    int count = 0;
                    SQLiteTransaction transaction = null;
                    for(int i = 0; i < spinDataItems.Count; i++)
                    {
                        if (spinDataItems[i].odd < _minOdd)
                            continue;

                        if(transaction == null)
                            transaction = connection.BeginTransaction();

                        string strCommand = "INSERT INTO spins (spintype, odd, data) VALUES (@spintype, @odd, @data)";
                        SQLiteCommand command = new SQLiteCommand(strCommand, connection, transaction);
                        command.Parameters.AddWithValue("@spintype", spinDataItems[i].spintype);
                        command.Parameters.AddWithValue("@odd", spinDataItems[i].odd);
                        command.Parameters.AddWithValue("@data", spinDataItems[i].data);
                        await command.ExecuteNonQueryAsync();

                        count++;
                    }

                    if(transaction != null)
                        transaction.Commit();

                    return count;
                }
            }
            catch (Exception e)
            {
                _logger.Error($"[Error was occured during in WriteSpinData]: {e.ToString()}");
                if(spinDataItems != null && spinDataItems.Count > 0)
                    Context.Parent.Tell(spinDataItems);

                return -1;
            }
        }

        public async Task CreateGameTable()
        {
            try
            {
                using(SQLiteConnection connection = new SQLiteConnection(_connectionString))
                {
                    await connection.OpenAsync();

                    string strCommand = string.Format("CREATE TABLE IF NOT EXISTS 'spins' ('id' INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,'spintype' INTEGER NOT NULL,'odd' real NOT NULL, 'data' text NOT NULL)");

                    SQLiteCommand sqlCommand = new SQLiteCommand(strCommand, connection);
                    await sqlCommand.ExecuteNonQueryAsync();

                    strCommand = "CREATE INDEX IF NOT EXISTS 'spin_index1' ON 'spins' ('id' ASC, 'odd' ASC)";
                    sqlCommand = new SQLiteCommand(strCommand, connection);
                    await sqlCommand.ExecuteNonQueryAsync();

                    strCommand = "CREATE INDEX IF NOT EXISTS 'spin_index2' ON 'spins' ('odd' ASC)";
                    sqlCommand = new SQLiteCommand(strCommand, connection);
                    await sqlCommand.ExecuteNonQueryAsync();
                }
            }
            catch(Exception e)
            {
                _logger.Error($"[CreateGameTable Error]: {e.ToString()}");
            }
        }
    }
}
