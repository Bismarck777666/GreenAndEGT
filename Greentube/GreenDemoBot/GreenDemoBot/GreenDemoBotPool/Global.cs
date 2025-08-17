using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.CompilerServices;
using System.Text;
using System.Threading.Tasks;
using NLog.Time;

namespace GreenDemoBot
{
    public static class Global
    {
        public static int totalCount = 0;
        public static int currentEmptyCount = 0;
        public static int winCount = 0;
        public static int selecteLineIndex = 0;
        public static decimal oddSum = 0;
        public static int emptyCount = 0;
        public static bool bEmptyDown = false;
        public static long prevSpinType = (long)MessageType.NormalSpin;

        public static Dictionary<string, GameInitData> gameNumberList = new Dictionary<string, GameInitData>
        {
             {"BookOfRaDeluxe",new GameInitData(){ kind="54", gameid="110",ogsgameid="pop_110_grt", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", }}},     //complete
             {"FairyQueen",new GameInitData(){ kind="54", gameid="281",ogsgameid="pop_281_grt", minbet="2", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", }}},     //complete
             {"LordOfTheOceanMagic",new GameInitData(){ kind="919", gameid="11412",ogsgameid="pop_d326d407_grt", minbet="2", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", }}},  //complete
             {"BookOfRaMagic",new GameInitData(){ kind="919", gameid="3377",ogsgameid="pop_3377_grt", minbet="5", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", }}},//complete
             {"Faust",new GameInitData(){ kind="54", gameid="2826",ogsgameid="pop_2826_grt", minbet="5", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", }}},//complete
             {"JustJewelsDeluxe",new GameInitData(){ kind="54", gameid="144",ogsgameid="pop_144_grt", minbet="2", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", }}}, //complete
             {"PowerStars",new GameInitData(){ kind="54", gameid="157",ogsgameid="pop_9385e6c0_grn", minbet="10", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", }}},//complete
             {"ColumbusDeluxe",new GameInitData(){ kind="54", gameid="111",ogsgameid="pop_111_grt", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", }}},//complete
             {"CaptainVenture",new GameInitData(){ kind="307", gameid="353",ogsgameid="pop_353_grt", minbet="2", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", }}}, //complete
             {"LuckyLadysCharmDeluxe",new GameInitData(){ kind="54", gameid="109",ogsgameid="pop_109_grt", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", }}},//complete
             {"DolphinsPearlDeluxe",new GameInitData(){ kind="54", gameid="108",ogsgameid="pop_108_grt", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", }}},//complete  
             {"GryphonsGoldDeluxe",new GameInitData(){ kind="54", gameid="725",ogsgameid="pop_725_grt", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10",}}},//?
             {"ShootingStars",new GameInitData(){ kind="545", gameid="1222",ogsgameid="pop_1222_grt", minbet="2", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10",}}},
             {"QueenOfHeartsDeluxe",new GameInitData(){ kind="54", gameid="458",ogsgameid="pop_458_grt", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10",}}},
             {"StarsInferno",new GameInitData(){ kind="11619", gameid="12628",ogsgameid="pop_c882c3e7_grt", minbet="2", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10",}}},
             {"GoldenArk",new GameInitData(){ kind="54", gameid="341",ogsgameid="pop_341_grt", minbet="5", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10",}}},
             {"WinterQueen",new GameInitData(){ kind="919", gameid="3361",ogsgameid="pop_3361_grt", minbet="1", lines= new List<string>() { "40"}}},
             {"RoaringForties",new GameInitData(){ kind="54", gameid="207",ogsgameid="pop_207_grt", minbet="1", lines= new List<string>() { "40"}}},                                                         //complete
             {"ChiliBomba",new GameInitData(){ kind="898", gameid="12089",ogsgameid="pop_9e517072_grt", minbet="1", lines= new List<string>() { "20"}}},//complete 
             {"SizzlingHotDeluxe",new GameInitData(){ kind="54", gameid="123",ogsgameid="pop_123_grt", minbet="4", lines= new List<string>() { "5" }}},     //complete
             {"DiamondMysteryFruitiliciousDeluxe",new GameInitData(){ kind="11619", gameid="16392",ogsgameid="pop_3b91eef9_grt", minbet="4", lines= new List<string>() { "5"}}},
             {"AlwaysHotDeluxe",new GameInitData(){ kind="54", gameid="634",ogsgameid="pop_634_grt", minbet="4", lines= new List<string>() { "5"}}},  //complete 
             {"UltraHotDeluxe",new GameInitData(){ kind="54", gameid="242",ogsgameid="pop_242_grt", minbet="4", lines= new List<string>() { "5"}}},
             {"EyeOfTheDragon",new GameInitData(){ kind="898", gameid="2701",ogsgameid="pop_2701_grt", minbet="2", lines= new List<string>() { "1", "3", "5","7", "10", }}},//complete
             {"BookOfRaClassic",new GameInitData(){ kind="54", gameid="174",ogsgameid="pop_174_grt", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", }}},//complete 
             {"DolphinsPearlClassic",new GameInitData(){ kind="54", gameid="239",ogsgameid="pop_239_grt", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9"}}},
             {"HotChance",new GameInitData(){ kind="54", gameid="306",ogsgameid="pop_306_grt", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5"}}},
             {"QueenCleopatra",new GameInitData(){ kind="898", gameid="2692",ogsgameid="pop_2692_grt", minbet="5", lines= new List<string>() { "1", "3", "5",  "7","10",}}},
             {"SummerQueen",new GameInitData(){ kind="919", gameid="3345",ogsgameid="pop_3345_grt", minbet="1", lines= new List<string>() { "1", "5", "10", "15", "20", "25", "30", "35", "40"}}},
             {"SpringQueen",new GameInitData(){ kind="919", gameid="3337",ogsgameid="pop_3337_grt", minbet="1", lines= new List<string>() { "1", "5", "10", "15", "20", "25", "30", "35", "40"}}},
             {"AutumnQueen",new GameInitData(){ kind="919", gameid="3353",ogsgameid="pop_3353_grt", minbet="1", lines= new List<string>() { "1", "5", "10", "15", "20", "25", "30", "35", "40"}}},
             {"MegaJoker",new GameInitData(){ kind="54", gameid="609",ogsgameid="pop_609_grt", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19","20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40",  }}},//complete
             {"Katana",new GameInitData(){ kind="54", gameid="158",ogsgameid="pop_158_grt", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19","20", }}},     //complete

             {"AfricanSimba",new GameInitData(){ kind="54", gameid="302",ogsgameid="pop_302_grt", minbet="1", lines= new List<string>() { "1", "3", "7", "15", "25"}}},
             {"DynamiteFortunes",new GameInitData(){ kind="898", gameid="15860",ogsgameid="pop_3e359882_grt", minbet="1", lines= new List<string>() { "20",}}},
             {"EmpireOfDead",new GameInitData(){ kind="919", gameid="12417",ogsgameid="pop_fdc343ad_grt", minbet="2", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10",}}},
             {"MoneyMaker",new GameInitData(){ kind="898", gameid="15346",ogsgameid="pop_8966642b_grt", minbet="2", lines= new List<string>() { "1"}}},
             {"CashConnectionCharmingLady",new GameInitData(){ kind="11289", gameid="11278",ogsgameid="pop_6c3d24be_grt", minbet="2", lines= new List<string>() { "10"}}},
             {"SuperCherry2000",new GameInitData(){ kind="898", gameid="10938",ogsgameid="pop_10938_grt", minbet="20", lines= new List<string>() { "1"}}},
             {"50RedHot7CloverLink",new GameInitData(){ kind="13002", gameid="12573",ogsgameid="pop_38f27314_grt", minbet="1", lines= new List<string>() { "50"}}},
             {"CashConnectionBookOfRa",new GameInitData(){ kind="11289", gameid="11772",ogsgameid="pop_cc3d144f_grt", minbet="1", lines= new List<string>() { "10"}}},
             {"SuperCherryLockNWin",new GameInitData(){ kind="15107", gameid="14191",ogsgameid="pop_32733a91_grt", minbet="20", lines= new List<string>() { "1",}}},
             {"DiamondLinkOasisRiches",new GameInitData(){ kind="15901", gameid="15974",ogsgameid="pop_91dffd41_grt", minbet="1", lines= new List<string>() { "25",}}},
             {"50RedHotBurningCloverLink",new GameInitData(){ kind="13002", gameid="12704",ogsgameid="pop_00c8e097_grt", minbet="1", lines= new List<string>() { "50",}}},
             {"DiamondLinkAlmightyKraken",new GameInitData(){ kind="15901", gameid="16507",ogsgameid="pop_5e28831d_grt", minbet="1", lines= new List<string>() { "25",}}},
             {"DiamondLinkCopsNRobbers",new GameInitData(){ kind="15901", gameid="16462",ogsgameid="pop_9888ba71_grt", minbet="1", lines= new List<string>() { "20",}}},
             {"GreatFortune",new GameInitData(){ kind="2578", gameid="11295",ogsgameid="pop_91344cf5_grn", minbet="1", lines= new List<string>() { "40",}}},
             {"DiamondLinkMightySanta",new GameInitData(){ kind="15901", gameid="15983",ogsgameid="pop_389ef058_grt", minbet="1", lines= new List<string>() { "25",}}},
             {"HotCherry",new GameInitData(){ kind="54", gameid="11244",ogsgameid="pop_bfaa7a53_grt", minbet="4", lines= new List<string>() { "5"}}},
             {"AlmightyJackpotsGardenOfPersephone",new GameInitData(){ kind="2578", gameid="10790",ogsgameid="pop_620cebd0_grn", minbet="1", lines= new List<string>() { "25",}}},
             {"GreatAmericanWilds",new GameInitData(){ kind="898", gameid="11255",ogsgameid="pop_27dff00c_grn", minbet="1", lines= new List<string>() { "50",}}},
             {"DiamondLinkMightySevens",new GameInitData(){ kind="15901", gameid="15975",ogsgameid="pop_fa695d44_grt", minbet="1", lines= new List<string>() { "25",}}},
             {"CharmingLadysBoom",new GameInitData(){ kind="898", gameid="13671",ogsgameid="pop_0c0b2fbc_grt", minbet="2", lines= new List<string>() { "10",}}},
             {"CashConnectionDolphinsPearl",new GameInitData(){ kind="11289", gameid="12777",ogsgameid="pop_b5062aad_grt", minbet="2", lines= new List<string>() { "10",}}},
             {"PrizeOfTheNile",new GameInitData(){ kind="898", gameid="11061",ogsgameid="pop_096b443d_grn", minbet="1", lines= new List<string>() { "30",}}},
             {"DiamondMysteryMegaBlaze",new GameInitData(){ kind="11619", gameid="15573",ogsgameid="pop_ba7c15e0_grt", minbet="1", lines= new List<string>() { "5"}}},
             {"WelcomeFortune",new GameInitData(){ kind="4375", gameid="10441",ogsgameid="pop_c2de4ef1_grt", minbet="1", lines= new List<string>() { "25",}}},
             {"TheGreatGambinisNightMagic",new GameInitData(){ kind="545", gameid="10381",ogsgameid="imsGameCode=pop_10381_grt", minbet="1", lines= new List<string>() { "20",}}},
             {"JuicyRiches",new GameInitData(){ kind="545", gameid="14803",ogsgameid="pop_89e07827_grt", minbet="1", lines= new List<string>() { "20",}}},
             {"DiamondLinkMightyElephant",new GameInitData(){ kind="15901", gameid="15981",ogsgameid="pop_ed4a2444_grt", minbet="1", lines= new List<string>() { "25",}}},
             {"CashConnectionGoldenBookOfRa",new GameInitData(){ kind="11289", gameid="13275",ogsgameid="pop_1a615fe6_grt", minbet="2", lines= new List<string>() { "10",}}},
             {"LotusFlower",new GameInitData(){ kind="2578", gameid="11334",ogsgameid="pop_57a231b8_grt", minbet="2", lines= new List<string>() { "10",}}},
             {"SmokingHot7s",new GameInitData(){ kind="11619", gameid="12225",ogsgameid="pop_39eb31ba_grt", minbet="4", lines= new List<string>() { "5",}}},
             {"RisingJoker",new GameInitData(){ kind="11619", gameid="12971",ogsgameid="pop_21295a0e_grt", minbet="2", lines= new List<string>() { "10",}}},
             {"CaptainVentureTreasuresOfTheSea",new GameInitData(){ kind="545", gameid="11561",ogsgameid="pop_b89f92e0_grt", minbet="2", lines= new List<string>() {"10",}}},
             {"CaribbeanHolidays",new GameInitData(){ kind="54", gameid="624",ogsgameid="pop_624_grt", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10","11", "12", "13", "14", "15", "16", "17", "18", "19", "20"}}},
             {"GoldStarFruits",new GameInitData(){ kind="936", gameid="2068",ogsgameid="pop_9a476158_grn", minbet="2", lines= new List<string>() { "10",}}},
             {"10ImperialCrownDeluxe",new GameInitData(){ kind="11619", gameid="15103",ogsgameid="pop_8c45e764_grt", minbet="2", lines= new List<string>() { "10",}}},
             {"25RedHot7CloverLink",new GameInitData(){ kind="13002", gameid="12568",ogsgameid="pop_250fd019_grt", minbet="1", lines= new List<string>() { "25",}}},
             {"25RedHotBurningCloverLink",new GameInitData(){ kind="13002", gameid="12699",ogsgameid="pop_247f1b34_grt", minbet="1", lines= new List<string>() { "25",}}},
             {"RichesOfBabylon",new GameInitData(){ kind="898", gameid="11152",ogsgameid="pop_9bb1c048_grt", minbet="1", lines= new List<string>() { "25",}}},
             {"SuperCircus",new GameInitData(){ kind="2578", gameid="11632",ogsgameid="pop_84a96db4_grt", minbet="1", lines= new List<string>() { "20",}}},
             {"BurningWild",new GameInitData(){ kind="898", gameid="11532",ogsgameid="pop_7350e6f3_grt", minbet="4", lines= new List<string>() { "5",}}},
             {"HaulOfHades",new GameInitData(){ kind="545", gameid="1225",ogsgameid="pop_1225_grt", minbet="1", lines= new List<string>() { "40",}}},
             {"WildCountry",new GameInitData(){ kind="2578", gameid="10182",ogsgameid="pop_10182_grt", minbet="1", lines= new List<string>() { "40",}}},

             {"TalesOfDarknessFullMoon",new GameInitData(){ kind="919", gameid="4496",ogsgameid="pop_4496_grt", minbet="1", lines= new List<string>() { "1", "5", "10", "15", "20", "25", "30", "35", "40"}}},
             {"DragonBlitz",new GameInitData(){ kind="2578", gameid="12158",ogsgameid="pop_8abbf71d_grt", minbet="1", lines= new List<string>() { "20"}}},


             {"LuckyLadysCharmDeluxe10",new GameInitData(){ kind="545", gameid="10695",ogsgameid="pop_10695_grt", minbet="1", lines= new List<string>() { "20",}}}, // 이건 특수 1:100:0 ->20

             {"PiggyPrizesWandOfRiches",new GameInitData(){ kind="898", gameid="17153",ogsgameid="pop_ed0e261a_grt", minbet="1", lines= new List<string>() { "20"}}}, //이건 특수경우 1:40:1 -> 20
             {"BookOfRaDeluxe10Winways",new GameInitData(){ kind="545", gameid="12198",ogsgameid="pop_cc0999d9_grt", minbet="1", lines= new List<string>() { "20",}}},  //1:1:0 ->20 , 2:1:0->40  
             {"50ExtremeHot",new GameInitData(){ kind="11619", gameid="12224",ogsgameid="pop_9fc50ed8_grt", minbet="1", lines= new List<string>() { "25",}}}, //1:50:0 ->25,   2:50:0 ->50, 
             {"TopOTheMoneyPotsOfWealth",new GameInitData(){ kind="545", gameid="11680",ogsgameid="pop_7f0cbb3d_grt", minbet="1", lines= new List<string>() { "20",}}},  //1:40:0 ->20,   2:40:0 ->40,
             {"FeelinFruityWinWays",new GameInitData(){ kind="545", gameid="13494",ogsgameid="pop_919f7dc0_grt", minbet="1", lines= new List<string>() { "20",}}}, //1:1:0 ->20 , 2:1:0->40 
             {"LoneStarJackpot",new GameInitData(){ kind="2578", gameid="11084",ogsgameid="pop_9f8fcde9_grn", minbet="1", lines= new List<string>() { "25",}}}, //1:1:0 ->25 , 2:1:0->50
             {"StarlightJackpotsAthenaGoddessOfWar",new GameInitData(){ kind="15656", gameid="15830",ogsgameid="pop_e4b4c184_grt", minbet="2", lines= new List<string>() { "10"}}}, //2:1:0 ->20 , 3:1:0->30 
             {"SmashingSevensWinWays",new GameInitData(){ kind="898", gameid="13677",ogsgameid="pop_a5ef5873_grt", minbet="2", lines= new List<string>() { "10",}}},   //2:1:0 ->20 , 3:1:0->30  
             {"WishUponAStar",new GameInitData(){ kind="2578", gameid="10846",ogsgameid="pop_ef8e62fb_grn", minbet="1", lines= new List<string>() { "25",}}}, //1:1:0 ->25 , 2:1:0->50
             {"AChristmasFullOfWilds",new GameInitData(){ kind="898", gameid="15741",ogsgameid="pop_f9fae958_grt", minbet="1", lines= new List<string>() { "20",}}},//1:30:0 ->20, 2:30:0 -> 40
             {"ManicPotions",new GameInitData(){ kind="898", gameid="11826",ogsgameid="pop_25a2fc34_grt", minbet="1", lines= new List<string>() { "20",}}},//1:0:0 ->20, 2:0:0 -> 40
             {"CyberWildz",new GameInitData(){ kind="898", gameid="15197",ogsgameid="pop_72728589_grt", minbet="1", lines= new List<string>() { "20",}}}, //1:15:0 ->20, 2:15:0 -> 40 
             {"40SupremeFruits",new GameInitData(){ kind="11619", gameid="11736",ogsgameid="pop_31aae8ad_grt", minbet="1", lines= new List<string>() { "20",}}},//1:40:0 ->20,   2:40:0 ->40,
             {"MythOfMedusaGold",new GameInitData(){ kind="919", gameid="10926",ogsgameid="pop_4cfc9697_grn", minbet="1", lines= new List<string>() { "50",}}},//1:25:0 ->50,   2:25:0 ->100,
             {"ArcticRace",new GameInitData(){ kind="2578", gameid="10105",ogsgameid="pop_10105_grt", minbet="1", lines= new List<string>() { "25",}}}, //1:1:0 -> 25, 2:1:0 -> 50
             {"DiamondTalesTheEmperorsNewClothes",new GameInitData(){ kind="898", gameid="16041",ogsgameid="pop_4b001f8e_grt", minbet="1", lines= new List<string>() { "20",}}}, //1:40:5 -> 20, 2:40:5 -> 40  
             {"StarSupreme",new GameInitData(){ kind="898", gameid="11639",ogsgameid="pop_cd575fa9_grt", minbet="2", lines= new List<string>() { "25",}}}, //2:50:0 ->50, 4:50:0 -> 100 
             {"BingoStaxxAmazonFury",new GameInitData(){ kind="2578", gameid="14393",ogsgameid="pop_c5728c62_grt", minbet="1", lines= new List<string>() { "75",}}}, //1:50:0 -> 75, 2:50:0 -> 150 
             {"RomeoJulietSealedWithAKiss",new GameInitData(){ kind="545", gameid="11099",ogsgameid="pop_296241c5_grn", minbet="1", lines= new List<string>() { "20",}}},//1:30:0 -> 20, 2:30:0 -> 40 
             {"ClashOfLegendsBattleLinesAnteBet",new GameInitData(){ kind="545", gameid="15000",ogsgameid="pop_2b776667_grt", minbet="1", lines= new List<string>() { "20",}}},//1:40:3 -> 20, 2:40:3 -> 40 
             {"ElectricFlamingo",new GameInitData(){ kind="2578", gameid="17106",ogsgameid="pop_58760db9_grt", minbet="1", lines= new List<string>() { "25",}}},//1:1:0 -> 25, 2:1:0 -> 50
             {"FuzanglongFireWilds",new GameInitData(){ kind="2578", gameid="11464",ogsgameid="pop_610ea125_grt", minbet="1", lines= new List<string>() { "25",}}},//1:1:0 -> 25, 2:1:0 -> 50 
             {"IrishCoins",new GameInitData(){ kind="2578", gameid="4635",ogsgameid="pop_4635_grt", minbet="1", lines= new List<string>() { "30",}}},//1:20:0 -> 30, 2:20:0->30
             {"JokerParty6",new GameInitData(){ kind="11619", gameid="13177",ogsgameid="pop_9e0ce112_grt", minbet="2", lines= new List<string>() { "10",}}},//2:50:0 -> 20, 3:50:0 -> 30, 
             {"GoddessOfegypt",new GameInitData(){ kind="898", gameid="12388",ogsgameid="pop_726f24c4_grt", minbet="2", lines= new List<string>() { "10",}}},  //2:1:0 -> 20, 3:1:0 -> 30
             {"SilverTrails",new GameInitData(){ kind="2578", gameid="11801",ogsgameid="pop_c7d9cdd3_grt", minbet="1", lines= new List<string>() { "30",}}}, //1:1:0 -> 30, 2:1:0 -> 60  
             {"ChilliElToro",new GameInitData(){ kind="2578", gameid="12710",ogsgameid="pop_16a85af8_grt", minbet="1", lines= new List<string>() { "50",}}},//1:1:0 -> 50, 2:1:0 ->100  
             {"MagnificentMerlin",new GameInitData(){ kind="2578", gameid="15846",ogsgameid="pop_68f59b6e_grt", minbet="1", lines= new List<string>() { "50",}}},//1:1:0 -> 50, 2:1:0 ->100
             {"StarCandy",new GameInitData(){ kind="898", gameid="14582",ogsgameid="pop_6a25b6c8_grt", minbet="2", lines= new List<string>() { "25",}}}, //2:50:0 -> 50, 4:50:0 -> 100    
             {"ApolloGodOfTheSun",new GameInitData(){ kind="545", gameid="3189",ogsgameid="pop_3189_grt", minbet="1", lines= new List<string>() { "20",}}},//1:100:0 -> 20, 2:100:0 -> 40
             //


             {"SizzlingHotDeluxe10",new GameInitData(){ kind="545", gameid="12723",ogsgameid="pop_f4986cd9_grt", minbet="4", lines= new List<string>() { "5"}}},
             {"DiamondLinkMightyBuffalo",new GameInitData(){ kind="54", gameid="15977",ogsgameid="pop_850206fd_grt", minbet="1", lines= new List<string>() { "25"}}},
             {"SizzlingHot6ExtraGold",new GameInitData(){ kind="919", gameid="3409",ogsgameid="pop_3409_grt", minbet="4", lines= new List<string>() { "5", "10"}}},
             {"BookOfStars",new GameInitData(){ kind="54", gameid="472",ogsgameid="pop_1ddf058f_grt", minbet="2", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19","20", "25"}}},
             {"PharaohsRing",new GameInitData(){ kind="54", gameid="406",ogsgameid="pop_406_grt", minbet="2", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19","20", "25"}}},
             {"BookOfRaDeluxe6",new GameInitData(){ kind="919", gameid="3319",ogsgameid="pop_3319_grt", minbet="3", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "20"}}},

             {"RumpelWildspins",new GameInitData(){ kind="54", gameid="445",ogsgameid="pop_445_grt", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10","11", "12", "13", "14", "15", "16", "17", "18", "19", "20" }}},
             // Extra End



             //new game
             {"FruitKingSuperCash",new GameInitData(){ kind="936", gameid="17648",ogsgameid="pop_b53ba6cc_grt", minbet="2", lines= new List<string>() { "10",}}},
             {"SantasRiches",new GameInitData(){ kind="545", gameid="11614",ogsgameid="pop_f0dbcaf2_grt", minbet="1", lines= new List<string>() { "20",}}},//com
             //{"CopsNRobbersDropShotDeluxe",new GameInitData(){ kind="545", gameid="13798",ogsgameid="pop_0618ddfd_grt", minbet="1", lines= new List<string>() { "25",}}},  //특성이 다른 게임
             //{"AlmightyReelsPowerOfZeus",new GameInitData(){ kind="2578", gameid="10257",ogsgameid="pop_10257_grt", minbet="1", lines= new List<string>() { "25",}}}, //특성이 다른 게임
             {"IslandHeat",new GameInitData(){ kind="2578", gameid="10543",ogsgameid="pop_10543_grt", minbet="1", lines= new List<string>() { "1","5","10","20","30"}}},//com
             {"FortuneFishing",new GameInitData(){ kind="919", gameid="13131",ogsgameid="pop_2a99bcca_grt", minbet="2", lines= new List<string>() { "5","10"}}},
             {"RisingTreasures",new GameInitData(){ kind="2578", gameid="11132",ogsgameid="pop_20b0fe7c_grt", minbet="1", lines= new List<string>() { "1","5","10","15","20"}}},
             {"Fruchteparadies10",new GameInitData(){ kind="545", gameid="12327",ogsgameid="pop_dcf8da91_grt", minbet="2", lines= new List<string>() { "20",}}},//1:100:0 -> 20 //com
             {"AncientGoddess",new GameInitData(){ kind="919", gameid="10701",ogsgameid="pop_43569292_grn", minbet="1", lines= new List<string>() { "1","5","10","15","20"}}},
             {"EyeOfTheQueen",new GameInitData(){ kind="919", gameid="11786",ogsgameid="pop_7995fde1_grt", minbet="2", lines= new List<string>() { "1","2","3","4","5","6","7","8","9","10"}}},
             {"EgyptianUnderworld",new GameInitData(){kind="545", gameid="14799",ogsgameid="pop_f29c4289_grt", minbet="1", lines= new List<string>() { "20"}}},//1:1:0 ->20 
             {"DragonWarrior",new GameInitData(){ kind="2578", gameid="10189",ogsgameid="pop_10189_grt", minbet="1", lines= new List<string>() { "1","5","10","20","30"}}}, //10라인부터 데이터 받아야함.
             {"BookOfRaTempleOfGold",new GameInitData(){ kind="54", gameid="10881",ogsgameid="pop_10881_grt", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", }}},

        };

        //freespin request :0
        public static bool IsSpecialFreeSpinGame1(string gameName)
        {
            switch (gameName)
            {
                case "CashConnectionCharmingLady":
                case "CashConnectionBookOfRa":
                case "CashConnectionDolphinsPearl":
                    return true;
            }
            return false;
        }
        // freespin request :0, :1, :2,...
        public static bool IsSpecialFreeSpinGame2(string gameName)
        {
            switch (gameName)
            {
                case "DiamondLinkMightyBuffalo":
                case "CashConnectionGoldenBookOfRa":
                case "DiamondLinkAlmightyKraken":
                case "DiamondLinkCopsNRobbers":
                case "DiamondLinkMightySanta":
                case "DiamondMysteryFruitiliciousDeluxe":
                case "BurningWild":             
                case "DiamondMysteryMegaBlaze":
                case "DiamondLinkMightyElephant":
                case "DiamondTalesTheEmperorsNewClothes":

                case "CyberWildz"://여기서부터 테스트 
                case "AChristmasFullOfWilds":
                case "ManicPotions":
                case "CharmingLadysBoom":  
                case "StarsInferno":  
                case "50RedHotBurningCloverLink": 


                    return true;
            }
            return false;
        }
        //IsSpecialFreeSpinGame2 - > last if :9 then :11, :12
        public static bool IsSpecialFreeSpinGame5(string gameName)
        {
            //switch (gameName)
            //{
            //    case "DiamondLinkOasisRiches":
            //    case "DiamondLinkMightySevens":
            //    case "DiamondLinkMightyElephant":
            //        return true;
            //}
            return false;
        }

        public static bool IsSpecialFreeSpinGame3(string gameName)
        {
            switch (gameName)
            {
                case "LordOfTheOceanMagic":
                case "StarCandy":
                case "ChilliElToro":
                case "SuperCircus":
                case "SilverTrails":
                case "RichesOfBabylon":
                case "CaptainVentureTreasuresOfTheSea":
                case "DragonBlitz":   //여기서부터는 체크해봐야함. 
                case "GreatAmericanWilds":

                case "FeelinFruityWinWays":
                case "HaulOfHades":
                case "AutumnQueen":
                    return true;
            }
            return false;
        }
        public static bool IsSpecialFreeSpinGame4(string gameName)
        {
            switch (gameName)
            {
                case "DiamondLinkOasisRiches":
                case "DiamondLinkMightySevens":
                case "DiamondLinkMightyElephant":
                case "JokerParty6": 
                case "RomeoJulietSealedWithAKiss": 
                case "25RedHot7CloverLink": 
                case "ArcticRace": 
                case "BingoStaxxAmazonFury":

                case "WishUponAStar":
                case "LoneStarJackpot": 
                case "AlmightyJackpotsGardenOfPersephone": 
                case "50ExtremeHot":                   
                case "StarsInferno":                   
                case "25RedHotBurningCloverLink"://////      
                case "50RedHot7CloverLink":         
                case "GoldStarFruits":         
                case "FuzanglongFireWilds":   
                case "ClashOfLegendsBattleLinesAnteBet": 
                case "SuperCherryLockNWin": 
                case "SuperCherry2000": 
                case "ChilliElToro":   
                case "MagnificentMerlin":           
                    return true;
            }
            return false;
        }

        public static int iFreeSpinRequestIndex = -1;
        public static int iRespinRequestIndex = -1;

        public static bool isFreeSpinStated = false;
        //public static Dictionary<string, GameInitData> gameNumberList = new Dictionary<string, GameInitData>()
        //{
        //     {"Gorilla",new GameInitData(){ kind="54", gameid="332",ogsgameid="1070035", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19","20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40","41", "42", "43", "44", "45", "46", "47", "48", "49", "50" }}},
        //     {"XtraHot",new GameInitData(){ kind="54", gameid="112",ogsgameid="1070019", minbet="1", lines= new List<string>() { "5" }}},//???
        //     {"MysticSecrets",new GameInitData(){ kind="54", gameid="314",ogsgameid="1070042", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", }}},
        //     {"LuckyLadysCharmDeluxe6",new GameInitData(){ kind="919", gameid="1054",ogsgameid="1070069", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "20"}}}, //
        //     {"PlentyOnTwenty",new GameInitData(){ kind="54", gameid="179",ogsgameid="1070000", minbet="1", lines= new List<string>() { "20"}}},
        //     {"RumpelWildspins",new GameInitData(){ kind="54", gameid="445",ogsgameid="1070033", minbet="1", lines= new List<string>() { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10","11", "12", "13", "14", "15", "16", "17", "18", "19", "20" }}},
        //};

    }
}
