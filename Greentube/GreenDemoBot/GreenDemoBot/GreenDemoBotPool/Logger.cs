using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.SqlServer.Server;

namespace GreenDemoBot
{
    public static class Logger
    {
        public static string fileName = "log.txt";
        public static void DoLog(string filename, string message)
        {
            string path = Path.Combine(filename + "_log.txt");
            File.AppendAllText(path, message + Environment.NewLine);
        }
    }
}
