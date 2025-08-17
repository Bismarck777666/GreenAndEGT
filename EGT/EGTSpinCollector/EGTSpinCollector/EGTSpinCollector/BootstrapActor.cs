using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Mime;
using System.Text;
using System.Threading.Tasks;
using Akka.Actor;
using Akka.Configuration;
using EGTSpinCollector.Database;

namespace EGTSpinCollector
{
    internal class BootstrapActor: ReceiveActor
    {
        private Config _configuration;
        private IActorRef _fetchManager;
        private IActorRef _sqliteWriter;
        protected readonly NLog.Logger _logger;

        public BootstrapActor(Config configuration)
        {
            _configuration = configuration;
            _logger = NLog.LogManager.GetCurrentClassLogger();
            Receive<string>(command =>
            {
                processCommand(command);
            });
        }

        public static Props Props(Config config) { 
            return Akka.Actor.Props.Create(() => new BootstrapActor(config));
        }

        private async void processCommand(string command)
        {
            switch(command)
            {
                case "startService":
                    _sqliteWriter = Context.ActorOf(SqliteWriter.Props(_configuration), "SqliteWriter");

                    _fetchManager = Context.ActorOf(SpinDataFetcher.Props(_configuration), "FetchManager");
                    _fetchManager.Tell("start");
                    break;
                case "terminateService":
                    try
                    {
                        await _fetchManager.GracefulStop(TimeSpan.FromSeconds(60), "terminate");
                        await _sqliteWriter.GracefulStop(TimeSpan.FromSeconds(60), "terminate");
                    }
                    catch (Exception e) 
                    {
                        _logger.Error($"[Error in terminateService ( BootstrapAcotor )]: {e.ToString()}");
                    }
                    finally
                    {
                        _logger.Info("********** Finished Fetching Spin Data ********");
                    }
                    break;
            }
        }
    }
}
