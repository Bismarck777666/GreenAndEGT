using Akka.Event;
using System;
using System.Collections.Generic;
using System.Diagnostics.SymbolStore;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static System.Collections.Specialized.BitVector32;

namespace GreenDemoBot.BitReader
{
    public class GreentubePacketSelection
    {
        public string Type { get; set; }
        public List<string> Data { get; set; }
    }
    public class GreentubeNormalGamePacket
    {
        public bool isSpinSavePacket { get; set; }
        public bool isFirstSpinRequestPacket { get; set; }
        public bool isSpinRequestPacket { get; set; }
        public bool isCollectRequestPacket { get; set; }
        public bool isBalanceRequestPacket { get; set; }
        public bool isFreespinRequestPacket { get; set; }
        public long messagetype { get; set; }
        public long messagestate { get; set; }
        public long sessionclose { get; set; }
        public long win { get; set; }
        public string reelandwinlineinfos { get; set; }
        public GreentubeNormalGamePacket(List<GreentubePacketSelection> packetSet, string gameName)
        {
            isBalanceRequestPacket = false;
            isSpinSavePacket = false;
            isFirstSpinRequestPacket = false;
            isSpinRequestPacket = false;
            isCollectRequestPacket = false;
            isFreespinRequestPacket = false;

            messagetype = (long)MessageType.NormalSpin;

            var lines = new List<string>();
            //foreach (var pkt in packetSet)
            //{
            //    if (pkt.Type == "\u0006S")
            //    {
            //        if (pkt.Data.ElementAt(0) == "0")
            //        {
            //            isBalanceRequestPacket = true;
            //        }
            //    }
            //    if (pkt.Data.ElementAt(0) == "\u001d")
            //    {
            //        isSpinRequestPacket = true;
            //    }
            //    if (pkt.Data.ElementAt(0) == "I00")
            //    {
            //        isFirstSpinRequestPacket = true;
            //    }
            //    if (pkt.Data.ElementAt(0) == "I11")
            //    {
            //        isSpinSavePacket = true;
            //    }
            //    if (pkt.Data.ElementAt(0) == "I10")
            //    {
            //        isCollectRequestPacket = true;
            //    }
            //    if (pkt.Type == "f")
            //    {
            //        isSpinSavePacket = true;

            //        messagetype = (long)MessageType.FreeSpin;
            //        int freespinCount = int.Parse(pkt.Data[0]);
            //        int currentFreespinCount = int.Parse(pkt.Data[1]);
            //        if (freespinCount == currentFreespinCount && pkt.Data[5] == pkt.Data[6])
            //            messagetype = (long)MessageType.LastFree;
            //        if (currentFreespinCount == 0 && int.Parse(pkt.Data[5]) == 0)
            //            messagetype = (long)MessageType.FreeStart;
            //        if (currentFreespinCount == 0 && pkt.Data[5] == pkt.Data[6])
            //            messagetype = (long)MessageType.FreeFirstCollect;
            //        if (currentFreespinCount > 0 && pkt.Data[5] != pkt.Data[6])
            //        {
            //            messagetype = (long)MessageType.FreeCashStart;
            //        }
            //        lines.Add(BuildPacketLine(pkt.Type, pkt.Data));
            //        Console.WriteLine(BuildPacketLine(pkt.Type, pkt.Data));
            //    }

            //    if (pkt.Type == "q")
            //    {
            //    }
            //    if (pkt.Type == "rw")
            //    {
            //        if (pkt.Data.Count >= 1 && int.TryParse(pkt.Data[0], out int rw))
            //        {
            //            win = rw;
            //        }
            //    }
            //    if (pkt.Type == "r" || pkt.Type == "l" || pkt.Type == "c" || pkt.Type == "o" || pkt.Type == "x" || pkt.Type == "v" || pkt.Type == ":d" || pkt.Type == "rw")
            //    {
            //        lines.Add(BuildPacketLine(pkt.Type, pkt.Data));
            //    }
            //}

            ///new-----------------------
            bool isS1 = false;
            bool isS5 = false;
            bool isS11 = false;
            bool isF = false;
            foreach (var pkt in packetSet)
            {
                if (pkt.Type == "\u0006S")
                {
                    if (pkt.Data.ElementAt(0) == "0")
                    {
                        isBalanceRequestPacket = true;
                    }
                }
                if (pkt.Data.ElementAt(0) == "\u001d")
                {
                    isSpinRequestPacket = true;
                }
                if (pkt.Data.ElementAt(0) == "I00")
                {
                    isFirstSpinRequestPacket = true;
                }
                if (pkt.Data.ElementAt(0) == "I11")
                {
                    isSpinSavePacket = true;
                }
                if (pkt.Data.ElementAt(0) == "I10")
                {
                    isCollectRequestPacket = true;
                }
                if (pkt.Type == "s")
                {
                    if (pkt.Data.ElementAt(0) == "1")
                    {
                        isS1 = true;
                    }
                    else if (pkt.Data.ElementAt(0) == "5")
                    {
                        isS5 = true;
                    }
                    else if (pkt.Data.ElementAt(0) == "11")
                    {
                        isS11 = true;
                    }

                }
                if (pkt.Type == "f")
                {
                    isSpinSavePacket = true;
                    isF = true;
                    lines.Add(BuildPacketLine(pkt.Type, pkt.Data));
                    Console.WriteLine(BuildPacketLine(pkt.Type, pkt.Data));
                }

                if (pkt.Type == "q")
                {
                }
                if (pkt.Type == "rw")
                {
                    if (pkt.Data.Count >= 1 && int.TryParse(pkt.Data[0], out int rw))
                    {
                        win = rw;
                    }
                }
                if (pkt.Type == "r" || pkt.Type == "l" || pkt.Type == "c" || pkt.Type == "o" || pkt.Type == "x" || pkt.Type == "v" || pkt.Type == ":d" || pkt.Type == "rw")
                {
                    lines.Add(BuildPacketLine(pkt.Type, pkt.Data));
                }
            }
            if (isF && isS11)
            {
                if (!Global.isFreeSpinStated)
                {
                    messagetype = (long)MessageType.FreeStart;
                    Global.isFreeSpinStated = true;
                }
                else
                {
                    messagetype = (long)MessageType.FreeCollect;
                }
            }
            else if (isF && isS5)
            {
                messagetype = (long)MessageType.FreeSpin;
            }
            else if (isS1 && Global.isFreeSpinStated)
            {
                messagetype = (long)MessageType.LastFree;
                Global.isFreeSpinStated = false;
                Logger.DoLog(gameName, "-----------------------------FreeSpin finished---------------------");
            }

            reelandwinlineinfos = string.Join("ÿ", lines.ToArray());
        }
        public string BuildPacketLine(string type, List<string> data)
        {
            return $"{type},{string.Join(",", data)}";
        }
    }

    public class GreentubeSpecialGamePacket
    {
        public bool isSpinSavePacket { get; set; }
        public bool isFirstSpinRequestPacket { get; set; }
        public bool isSpinRequestPacket { get; set; }
        public bool isCollectRequestPacket { get; set; }
        public bool isBalanceRequestPacket { get; set; }
        public bool isFreespinRequestPacket { get; set; }
        public long messagetype { get; set; }
        public long messagestate { get; set; }
        public long sessionclose { get; set; }
        public long win { get; set; }
        public string reelandwinlineinfos { get; set; }
        public GreentubeSpecialGamePacket(List<GreentubePacketSelection> packetSet, string gameName)
        {
            isBalanceRequestPacket = false;
            isSpinSavePacket = false;
            isFirstSpinRequestPacket = false;
            isSpinRequestPacket = false;
            isCollectRequestPacket = false;
            isFreespinRequestPacket = false;

            messagetype = (long)MessageType.NormalSpin;

            bool isFreeSpin = false;
            bool isS13 = false;
            bool isS5 = false;
            bool isS11 = false;
            bool isV = false;
            int iVLastValue = -2;
            bool isC = false;
            bool isS1 = false;
            bool isF = false;

            var lines = new List<string>();
            foreach (var pkt in packetSet)
            {
                if (pkt.Type == "\u0006S")
                {
                    if (pkt.Data.ElementAt(0) == "0")
                    {
                        isBalanceRequestPacket = true;
                    }
                }
                if (pkt.Data.ElementAt(0) == "\u001d")
                {
                    isSpinRequestPacket = true;
                }
                if (pkt.Data.ElementAt(0) == "I00")
                {
                    isFirstSpinRequestPacket = true;
                }
                if (pkt.Data.ElementAt(0) == "I11")
                {
                    isSpinSavePacket = true;
                }
                if (pkt.Data.ElementAt(0) == "I10")
                {
                    isCollectRequestPacket = true;
                }


                if (pkt.Type == "s" && pkt.Data.ElementAt(0) == "13")
                {
                    isS13 = true;
                }
                if (pkt.Type == "s" && pkt.Data.ElementAt(0) == "11")
                {
                    isS11 = true;
                }
                if (pkt.Type == "s" && pkt.Data.ElementAt(0) == "5")
                {
                    isS5 = true;
                }
                if (pkt.Type == "s" && pkt.Data.ElementAt(0) == "1")
                {
                    isS1 = true;
                }
                if (pkt.Type == "c")
                {
                    isC = true;
                }
                if (pkt.Type == "v")
                {
                    isV = true;
                    string lastData = pkt.Data[pkt.Data.Count - 1];
                    var arr = lastData.Split(';');
                    int.TryParse(arr[arr.Length - 1], out iVLastValue);
                }
                if (pkt.Type == "f")
                {
                    isSpinSavePacket = true;
                    isF = true;
                    lines.Add(BuildPacketLine(pkt.Type, pkt.Data));
                    Console.WriteLine(BuildPacketLine(pkt.Type, pkt.Data));
                }


                if (pkt.Type == "q")
                {
                }
                if (pkt.Type == "rw")
                {
                    if (pkt.Data.Count >= 1 && int.TryParse(pkt.Data[0], out int rw))
                    {
                        win = rw;
                    }
                }
                if (pkt.Type == "r" || pkt.Type == "l" || pkt.Type == "c" || pkt.Type == "o" || pkt.Type == "x" || pkt.Type == "v" || pkt.Type == ":d" || pkt.Type == "rw")
                {
                    lines.Add(BuildPacketLine(pkt.Type, pkt.Data));
                }
            }

            if (isS13 && isV)
            {
                isSpinSavePacket = true;
                if (!Global.isFreeSpinStated)
                {
                    Global.iFreeSpinRequestIndex++;
                    messagetype = (long)MessageType.FreeStart;
                    Global.isFreeSpinStated = true;
                }
                else
                {
                    if (iVLastValue == 0)
                    {
                        messagetype = (long)MessageType.ExtendFree;
                    }
                    else if (iVLastValue > 0)
                    {
                        messagetype = (long)MessageType.FreeSpin;
                        Global.iFreeSpinRequestIndex++;
                    }
                    else
                    {
                        messagetype = (long)MessageType.Respin;
                    }
                }
            }
            if ((isCollectRequestPacket) && (isS5 || isS11) && Global.isFreeSpinStated)
            {
                isSpinSavePacket = true;
                if (isS11)
                {
                    isSpinSavePacket = true;
                    messagetype = (long)MessageType.FreeCashStart;
                }
                if (isS5)
                {
                    isSpinSavePacket = true;
                    messagetype = (long)MessageType.FreeCashSpin;
                }
            }
            if ((isSpinSavePacket) && isS1 && Global.isFreeSpinStated)
            {
                Global.iFreeSpinRequestIndex = -1;
                messagetype = (long)MessageType.LastFree;
                Global.isFreeSpinStated = false;
                Console.WriteLine("--------------Freespin finished.-----------------------");
            }
            reelandwinlineinfos = string.Join("ÿ", lines.ToArray());
        }
        public string BuildPacketLine(string type, List<string> data)
        {
            return $"{type},{string.Join(",", data)}";
        }
    }
    public class GreentubeSpecial3GamePacket
    {
        public bool isSpinSavePacket { get; set; }
        public bool isFirstSpinRequestPacket { get; set; }
        public bool isSpinRequestPacket { get; set; }
        public bool isCollectRequestPacket { get; set; }
        public bool isBalanceRequestPacket { get; set; }
        public bool isFreespinRequestPacket { get; set; }
        public long messagetype { get; set; }
        public long messagestate { get; set; }
        public long sessionclose { get; set; }
        public long win { get; set; }
        public string reelandwinlineinfos { get; set; }
        public GreentubeSpecial3GamePacket(List<GreentubePacketSelection> packetSet, string gameName)
        {
            isBalanceRequestPacket = false;
            isSpinSavePacket = false;
            isFirstSpinRequestPacket = false;
            isSpinRequestPacket = false;
            isCollectRequestPacket = false;
            isFreespinRequestPacket = false;

            messagetype = (long)MessageType.NormalSpin;

            bool isFreeSpin = false;
            bool isS13 = false;
            bool isS5 = false;
            bool isS11 = false;
            bool isV = false;
            bool isC = false;
            bool isS1 = false;
            bool isF = false;
            bool isS15 = false;

            var lines = new List<string>();
            foreach (var pkt in packetSet)
            {
                if (pkt.Type == "\u0006S")
                {
                    if (pkt.Data.ElementAt(0) == "0")
                    {
                        isBalanceRequestPacket = true;
                    }
                }
                if (pkt.Data.ElementAt(0) == "\u001d")
                {
                    isSpinRequestPacket = true;
                }
                if (pkt.Data.ElementAt(0) == "I00")
                {
                    isFirstSpinRequestPacket = true;
                }
                if (pkt.Data.ElementAt(0) == "I11")
                {
                    isSpinSavePacket = true;
                }
                if (pkt.Data.ElementAt(0) == "I10")
                {
                    isCollectRequestPacket = true;
                }

                if (pkt.Type == "s" && pkt.Data.ElementAt(0) == "13")
                {
                    isS13 = true;
                }
                if (pkt.Type == "s" && pkt.Data.ElementAt(0) == "11")
                {
                    isS11 = true;
                }
                if (pkt.Type == "s" && pkt.Data.ElementAt(0) == "5")
                {
                    isS5 = true;
                }
                if (pkt.Type == "s" && pkt.Data.ElementAt(0) == "1")
                {
                    isS1 = true;
                }
                if (pkt.Type == "s" && pkt.Data.ElementAt(0) == "15")
                {
                    isS15 = true;
                }
                if (pkt.Type == "c")
                {
                    isC = true;
                }
                if (pkt.Type == "v")
                {
                    isV = true;
                }

                if (pkt.Type == "f")
                {
                    isSpinSavePacket = true;
                    isF = true;
                    lines.Add(BuildPacketLine(pkt.Type, pkt.Data));
                    Console.WriteLine(BuildPacketLine(pkt.Type, pkt.Data));
                }
                

                if (pkt.Type == "q")
                {
                }
                if (pkt.Type == "rw")
                {
                    if (pkt.Data.Count >= 1 && int.TryParse(pkt.Data[0], out int rw))
                    {
                        win = rw;
                    }
                }
                if (pkt.Type == "r" || pkt.Type == "l" || pkt.Type == "c" || pkt.Type == "o" || pkt.Type == "x" || pkt.Type == "v" || pkt.Type == ":d" || pkt.Type == "rw")
                {
                    lines.Add(BuildPacketLine(pkt.Type, pkt.Data));
                }
            }
            if ((isS13 || isS11 || isS15 | isS5 || isS1) && isF)
            {
                isSpinSavePacket = true;
                if (Global.iFreeSpinRequestIndex == -1 && isS11)
                {
                    messagetype = (long)MessageType.FreeCashStart;
                    //collect
                    Global.iFreeSpinRequestIndex++;
                }
                if (isS15)
                {
                    messagetype = (long)MessageType.FreeFirstCollect;
                    Global.iFreeSpinRequestIndex++;
                }
                if ((isCollectRequestPacket) && (isS5 || isS11) && Global.iFreeSpinRequestIndex != -1)
                {

                    if (isS11)
                    { //collect   
                        isSpinSavePacket = true;
                        messagetype = (long)MessageType.FreeCashStart;
                    }
                    if (isS5)
                    {//send 60
                        isSpinSavePacket = true;
                        messagetype = (long)MessageType.FreeCashSpin;
                    }

                }
                else if ((isSpinSavePacket) && isS1 && Global.iFreeSpinRequestIndex != -1)
                {
                    isSpinSavePacket = true;
                    Global.iFreeSpinRequestIndex = -1;
                    messagetype = (long)MessageType.LastFree;
                    Console.WriteLine("--------------Freespin finished.-----------------------");
                }

            }

            reelandwinlineinfos = string.Join("ÿ", lines.ToArray());
        }
        public string BuildPacketLine(string type, List<string> data)
        {
            return $"{type},{string.Join(",", data)}";
        }
    }



     //일반 프리스핀, 특수프리스핀 함께 있음
    public class GreentubeSpecial4GamePacket
    {
        public bool isSpinData { get; set; }
        public bool isSpinSavePacket { get; set; }
        public bool isFirstSpinRequestPacket { get; set; }
        public bool isSpinRequestPacket { get; set; }
        public bool isCollectRequestPacket { get; set; }
        public bool isBalanceRequestPacket { get; set; }
        public bool isFreespinRequestPacket { get; set; }
        public long messagetype { get; set; }
        public long messagestate { get; set; }
        public long sessionclose { get; set; }
        public long win { get; set; }
        public string reelandwinlineinfos { get; set; }
        public GreentubeSpecial4GamePacket(List<GreentubePacketSelection> packetSet, string gameName)
        {
            isBalanceRequestPacket = false;
            isSpinSavePacket = false;
            isFirstSpinRequestPacket = false;
            isSpinRequestPacket = false;
            isCollectRequestPacket = false;
            isFreespinRequestPacket = false;

            messagetype = (long)MessageType.NormalSpin;

            var lines = new List<string>();
            ///new-----------------------
            bool isS1 = false;
            bool isS5 = false;
            bool isS11 = false;
            bool isS13 = false;
            bool isS15 = false;
            bool isF = false;
            bool isV = false;
            int iVLastValue = -2;

            foreach (var pkt in packetSet)
            {
                if (pkt.Type == "\u0006S")
                {
                    if (pkt.Data.ElementAt(0) == "0")
                    {
                        isBalanceRequestPacket = true;
                    }
                }
                if (pkt.Data.ElementAt(0) == "\u001d")
                {
                    isSpinRequestPacket = true;
                }
                if (pkt.Data.ElementAt(0) == "I00")
                {
                    isFirstSpinRequestPacket = true;
                }
                if (pkt.Data.ElementAt(0) == "I11")
                {
                    isSpinSavePacket = true;
                }
                if (pkt.Data.ElementAt(0) == "I10")
                {
                    isCollectRequestPacket = true;
                }
                if(pkt.Type == "v")
                {
                    isV = true;
                    string lastData = pkt.Data[pkt.Data.Count - 1];
                    var arr = lastData.Split(';');
                    int.TryParse(arr[arr.Length - 1], out iVLastValue);
                }
                if (pkt.Type == "s")
                {
                    if (pkt.Data.ElementAt(0) == "1")
                    {
                        isS1 = true;
                    }
                    else if (pkt.Data.ElementAt(0) == "5")
                    {
                        isS5 = true;
                    }
                    else if (pkt.Data.ElementAt(0) == "11")
                    {
                        isS11 = true;
                    }
                    else if (pkt.Data.ElementAt(0) == "13")
                    {
                        isS13 = true;
                    }
                    else if (pkt.Data.ElementAt(0) == "15")
                    {
                        isS15 = true;
                    }

                }
                if (pkt.Type == "f")
                {
                    isSpinSavePacket = true;
                    isF = true;
                    lines.Add(BuildPacketLine(pkt.Type, pkt.Data));
                    Console.WriteLine(BuildPacketLine(pkt.Type, pkt.Data));
                }

                if (pkt.Type == "q")
                {
                }
                if (pkt.Type == "rw")
                {
                    if (pkt.Data.Count >= 1 && int.TryParse(pkt.Data[0], out int rw))
                    {
                        win = rw;
                    }
                }
                if (pkt.Type == "r" || pkt.Type == "l" || pkt.Type == "c" || pkt.Type == "o" || pkt.Type == "x" || pkt.Type == "v" || pkt.Type == ":d" || pkt.Type == "rw")
                {
                    lines.Add(BuildPacketLine(pkt.Type, pkt.Data));
                }
            }

            if (isS13 & isV)
            {
                //프리스핀 발동시 :0을 보내고 다음부터는 :1, :2,...을 보내든지 아니면 :0, :0, :0을 보내
                isSpinSavePacket = true;
                if (!Global.isFreeSpinStated)
                {
                    Global.iFreeSpinRequestIndex++;
                    messagetype = (long)MessageType.SpecialFreeStart;      //:0
                    Global.isFreeSpinStated = true;
                }
                else
                {
                    if (iVLastValue == 0)
                    {
                        messagetype = (long)MessageType.ExtendFree; //이것은 게임별로 별도로..혹은 같은수도 있고.
                    }
                    else if (iVLastValue > 0)
                    {
                        messagetype = (long)MessageType.SpecialFreeSpin;   //:0 혹은 :1, :2,...
                        Global.iFreeSpinRequestIndex++;
                    }
                    else
                    {
                        messagetype = (long)MessageType.Respin;   //:0
                    }
                }
            }
            else if (isS11)
            {
                if (isF)
                {
                    isSpinSavePacket = true;
                    if (!Global.isFreeSpinStated)
                    {
                        Global.iFreeSpinRequestIndex++;
                        messagetype = (long)MessageType.FreeStart;  //40
                        Global.isFreeSpinStated = true;
                    }
                    else
                    {
                        messagetype = (long)MessageType.Collect;     //40
                    }
                }
                else if(Global.isFreeSpinStated)
                {
                    isSpinSavePacket = true;
                    messagetype = (long)MessageType.Collect;  //40
                }
            }
            else if(isS5)
            {
                isSpinSavePacket = true;
                messagetype = (long)MessageType.FreeSpin;    //60
            }
            else if(isS15)
            {
                isSpinSavePacket = true;
                messagetype = (long)MessageType.SelectSpin;
            }
            else if (isS1 && Global.isFreeSpinStated)
            {
                messagetype = (long)MessageType.LastFree;    //  30
                Global.isFreeSpinStated = false;
                Global.iFreeSpinRequestIndex = -1;
                Logger.DoLog(gameName, "-----------------------------FreeSpin finished---------------------");
            }


            reelandwinlineinfos = string.Join("ÿ", lines.ToArray());
        }
        public string BuildPacketLine(string type, List<string> data)
        {
            return $"{type},{string.Join(",", data)}";
        }
    }
}
