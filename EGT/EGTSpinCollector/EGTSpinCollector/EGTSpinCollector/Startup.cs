using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Akka.Actor;
using Akka.Configuration;

namespace EGTSpinCollector
{
    internal class Startup
    {
        private ActorSystem _system;
        private IActorRef _bootstrapActor;

        public bool Start()
        {
            var logger = NLog.LogManager.GetCurrentClassLogger();
            logger.Info("Starting Connect Service...");

            Config clusterConfig = null;
            try
            {
                clusterConfig = ConfigurationFactory.ParseString(File.ReadAllText("config.hocon"));
            }
            catch (Exception ex) {
                logger.Error("Please make sure if config.hocon file is correctly formatted");
                return false;
            }

            var connectorConfig = clusterConfig.GetConfig("greentube");
            if (connectorConfig == null) {
                logger.Error("config.hocon doesn't contain configuration");
                return false;
            }

            _system = ActorSystem.Create("FetchData", clusterConfig);

            _bootstrapActor = _system.ActorOf(BootstrapActor.Props(connectorConfig), "bootstrap");
            _bootstrapActor.Tell("startService");
            return true;
        }

        public async Task StopAsync()
        {
            var logger = NLog.LogManager.GetCurrentClassLogger();
            logger.Info("Stop Service Started...");
            try
            {
                await _bootstrapActor.Ask<bool>("terminateService");
            }
            catch (Exception ex)
            {
                logger.Error("Exception has been occured in Stopping bootstrap actor {0}", ex.ToString());
            };

            await CoordinatedShutdown.Get(_system).Run(CoordinatedShutdown.ClrExitReason.Instance);
        }
    }
}
