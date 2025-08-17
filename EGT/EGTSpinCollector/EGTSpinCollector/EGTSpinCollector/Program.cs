using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Topshelf;

namespace EGTSpinCollector
{
    internal class Program
    {
        static void Main(string[] args)
        {
            HostFactory.Run(x =>
            {
                x.Service<Startup>(serviceConfig =>
                {
                    serviceConfig.ConstructUsing(name => new Startup());
                    serviceConfig.WhenStarted(os => os.Start());
                    serviceConfig.WhenStopped(os => os.StopAsync().Wait());
                });

                x.RunAsLocalSystem();

                x.SetDescription("Startup for Fetch Solution");
                x.SetServiceName("Startup for Fetch Solution");
                x.SetDisplayName("Startup for Fetch Solution");
                x.StartAutomatically();
            });
        }
    }
}
