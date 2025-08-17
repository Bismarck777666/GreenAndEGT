using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace EGTSpinCollector.Database
{
    public class SpinDataQueue
    {
        private static SpinDataQueue _instance = new SpinDataQueue();

        public static SpinDataQueue Instance
        { get { return _instance; } }

        public List<SpinData> _dataQueue = new List<SpinData>();

        public void InsertSpinDataToQueue(SpinData data)
        {
            lock (_dataQueue)
            {
                _dataQueue.Add(data);
            }
        }

        public void PushSpinDataItems(List<SpinData> data)
        { 
            _dataQueue.InsertRange(0, data);
        }

        public List<SpinData> PopSpinDataItems(int count = 10000)
        { 
            List<SpinData> items = new List<SpinData>();

            if(_dataQueue.Count < count)
                count = _dataQueue.Count;

            if (count == 0)
                return null;

            items.AddRange(_dataQueue.GetRange(0, count));
            _dataQueue.RemoveRange(0, items.Count);
            return items;
        }
    }

    public class SpinData
    { 
        public int spintype { get; set; } 
        public double odd {  get; set; }
        public string data { get; set; }
    }
}
