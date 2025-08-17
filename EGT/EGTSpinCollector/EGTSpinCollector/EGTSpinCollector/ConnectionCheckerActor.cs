using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Akka.Actor;

namespace EGTSpinCollector
{
    internal class ConnectionCheckerActor : ReceiveActor
    {
        private ICancelable _tickCancelable;

        private readonly TimeSpan pingTickInterval = TimeSpan.FromMilliseconds(5000);
        private readonly TimeSpan pingInterval = TimeSpan.FromMilliseconds(4000);
        private readonly TimeSpan lostConnectionInterval = TimeSpan.FromMilliseconds(20000);

        private DateTime _lastTicktime;
        protected readonly NLog.Logger _logger;

        public ConnectionCheckerActor()
        {
            this._lastTicktime = DateTime.UtcNow;
            this._logger = NLog.LogManager.GetCurrentClassLogger();

            Receive<Tick>(_ => HandleTick());
            Receive<LastTickUpdate>(param =>
            {
                _lastTicktime = DateTimeOffset.FromUnixTimeMilliseconds(param.timestamp).UtcDateTime;
            });
        }

        public static Props Props()
        {
            return Akka.Actor.Props.Create(() => new ConnectionCheckerActor());
        }

        protected override void PreStart()
        {
            _tickCancelable = Context.System.Scheduler.ScheduleTellRepeatedlyCancelable(
                initialDelay: TimeSpan.Zero,
                interval: pingTickInterval,
                receiver: Self,
                message: new Tick(),
                sender: Self);
        }

        protected override void PostStop()
        {
            _tickCancelable.Cancel();
        }

        private void HandleTick()
        {
            var ellapsedTime = DateTime.UtcNow - _lastTicktime;
            if (ellapsedTime > lostConnectionInterval)
            {
                Context.System.EventStream.Publish(new LostConnectionEvent());
                LostConnectionHandler();
            }
            else if (ellapsedTime > pingInterval)
            {
                SendPing();
            }
        }

        private void LostConnectionHandler()
        {
            Console.WriteLine("Lost connection handling...");
        }

        private void SendPing()
        {
            Context.Parent.Tell(new SendPing(), Self);
        }
    }
}
