using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Net.Http;
using System.Net;
using Hocon;
using System.IO;
using Topshelf;

namespace GreenDemoBot
{
    class Program
    {
        static void Main(string[] args)
        {
            HostFactory.Run(x => {

                x.Service<GreenBotService>(serviceConfig => {
                    serviceConfig.ConstructUsing(name => new GreenBotService());
                    serviceConfig.WhenStarted(os => os.Start());
                    serviceConfig.WhenStopped(os => os.StopAsync().Wait());
                });

                x.RunAsLocalSystem();

                x.SetDescription("GreenDemoBotPool for Bot Solution");
                x.SetServiceName("GreenDemoBotPool");
                x.SetDisplayName("GreenDemoBotPool");
                x.StartAutomatically();
            });
        }
    }
}
