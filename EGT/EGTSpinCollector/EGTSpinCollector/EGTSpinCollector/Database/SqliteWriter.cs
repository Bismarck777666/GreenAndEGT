using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Akka.Actor;
using Akka.Configuration;

namespace EGTSpinCollector.Database
{
    public class SqliteWriter : ReceiveActor
    {
        protected readonly NLog.Logger _logger;
        private Config _config = null;
        private IActorRef _workerChild = null;
        private bool _isSuttingDown = false;

        public SqliteWriter(Config config)
        {
            _logger = NLog.LogManager.GetCurrentClassLogger();
            _config = config;

            Receive<string> (ProcessCommand);
            Receive<SpinData>(_ => { SpinDataQueue.Instance.InsertSpinDataToQueue(_); });
            Receive<List<SpinData>> (_ => { SpinDataQueue.Instance.PushSpinDataItems(_); });
            Receive<Terminated>(_ =>
            {
                _logger.Info("[SqliteWriter]: Terminated");
                if(_isSuttingDown)
                {
                    if (_workerChild != null && _.ActorRef.Equals(_workerChild))
                        _workerChild = null;

                    if(_workerChild == null)
                    {
                        _logger.Info("[SqliteWriter Terminated]: Ended");
                        Self.Tell(PoisonPill.Instance);
                    }
                }   
            });
        }

        public static Props Props(Config config)
        {
            return Akka.Actor.Props.Create(() => new SqliteWriter(config));
        }

        protected override void PreStart()
        {
            base.PreStart();
            _workerChild = Context.ActorOf(SqliteWriteWorker.Props(_config), "SqliteWriteWorker");
        }

        protected override void PreRestart(Exception reason, object message)
        {
            Self.Tell(message);
            base.PreRestart(reason, message);
        }

        private void ProcessCommand(string command)
        {
            if(command == "PopSpinDataItems")
            {
                Sender.Tell(SpinDataQueue.Instance.PopSpinDataItems());
            }
            else if (command == "terminate")
            {
                _isSuttingDown = true;
                _workerChild.Tell("flush");
                _workerChild.Tell(PoisonPill.Instance);
            }
        }
    }
}
