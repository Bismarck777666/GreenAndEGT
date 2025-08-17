using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.IO;
using System.Net.Http;
using System.Security.Policy;

namespace DownloadResources
{
    internal class Program
    {
        static void Main(string[] args)
        {
            DirectoryInfo directoryInfo = new DirectoryInfo("F:\\Jobs\\GodCasino\\GodCasinoClient\\GodCasinoClient\\PPGame\\common\\games-html5\\games\\vs");

            string[] langs = new string[] {"ko", "zh", "ms" };
            DirectoryInfo[] subDirs = directoryInfo.GetDirectories();
            for(int i = 0; i < subDirs.Length; i++)
            {
                string strPath = subDirs[i].FullName + "\\desktop\\packages\\";
                for(int j = 0; j < langs.Length; j++)
                {
                    string strFileName = strPath + langs[j] + "_desktop.json";
                    string strURL      = string.Format("https://static-s3-hk1.ppgames.net/gs2c/common/games-html5/games/vs/{0}/desktop/packages/{1}_desktop.json",
                        subDirs[i], langs[j]);

                    if (!File.Exists(strFileName))
                        downloadFile(strURL, strFileName);

                    strFileName = strPath + langs[j] + "_GUI_desktop.json";
                    strURL = string.Format("https://static-s3-hk1.ppgames.net/gs2c/common/games-html5/games/vs/{0}/desktop/packages/{1}_GUI_desktop.json",
                        subDirs[i], langs[j]);

                    if (!File.Exists(strFileName))
                        downloadFile(strURL, strFileName);
                }
                strPath = subDirs[i].FullName + "\\mobile\\packages\\";
                for (int j = 0; j < langs.Length; j++)
                {
                    string strFileName = strPath + langs[j] + "_mobile.json";
                    string strURL = string.Format("https://static-s3-hk1.ppgames.net/gs2c/common/games-html5/games/vs/{0}/mobile/packages/{1}_mobile.json",
                        subDirs[i], langs[j]);

                    if (!File.Exists(strFileName))
                        downloadFile(strURL, strFileName);

                    strFileName = strPath + langs[j] + "_GUI_mobile.json";
                    strURL = string.Format("https://static-s3-hk1.ppgames.net/gs2c/common/games-html5/games/vs/{0}/mobile/packages/{1}_GUI_mobile.json",
                        subDirs[i], langs[j]);

                    if (!File.Exists(strFileName))
                        downloadFile(strURL, strFileName);
                }
            }

        }
        static void downloadFile(string strURL, string strFileName)
        {
            try
            {
                HttpClient client = new HttpClient();
                var response = client.GetAsync(strURL).Result;
                using (var fs = new FileStream(strFileName, FileMode.CreateNew))
                {
                    response.Content.CopyToAsync(fs).Wait();
                }
            }
            catch(Exception ex)
            {

            }
         }
    }
}
