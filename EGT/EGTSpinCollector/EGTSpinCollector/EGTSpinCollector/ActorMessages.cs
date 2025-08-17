using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace EGTSpinCollector
{
    public class Tick { }
    public class  LastTickUpdate 
    {
        public long timestamp;
    }
    public class LostConnectionEvent { }
    public class StartPing { }
    public class  SendPing { }
}
