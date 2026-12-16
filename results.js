const trialsCSV = `model_id,map,method,round,truth,decision,reference,observed,input,output,seconds,status
0,Ex01,A,1,FAIL,FAIL,Point Size Nominal,Point Size Nominal,912,1100,11.91144,ok
0,Ex01,A,2,FAIL,FAIL,Point Size Nominal,Point Size Nominal,912,1053,10.45324,ok
0,Ex01,A,3,FAIL,FAIL,Point Size Nominal,Point Size Nominal,912,1256,12.40678,ok
0,Ex01,B,1,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1122,1885,19.47352,ok
0,Ex01,B,2,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1122,1553,15.83381,ok
0,Ex01,B,3,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1122,2402,24.88577,ok
0,Ex01,C,1,FAIL,FAIL,Point Size Nominal,Point Size Nominal,896,1058,11.27339,ok
0,Ex01,C,2,FAIL,FAIL,Point Size Nominal,Point Size Nominal,896,738,7.57605,ok
0,Ex01,C,3,FAIL,FAIL,Point Size Nominal,Point Size Nominal,896,769,8.0304,ok
0,Ex02,A,1,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,912,530,5.47065,ok
0,Ex02,A,2,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,912,726,7.2591,ok
0,Ex02,A,3,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,912,634,6.21861,ok
0,Ex02,B,1,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1122,468,5.72259,ok
0,Ex02,B,2,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1122,491,5.02226,ok
0,Ex02,B,3,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1122,470,4.70143,ok
0,Ex02,C,1,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,896,317,5.05562,ok
0,Ex02,C,2,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,896,285,3.20792,ok
0,Ex02,C,3,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,896,394,3.9903,ok
0,Ex03,A,1,FAIL,UNKNOWN,Point Shape Ordinal,,940,873,8.91394,json
0,Ex03,A,2,FAIL,PASS,Point Shape Ordinal,Point Shape Nominal,940,1053,10.45184,ok
0,Ex03,A,3,FAIL,PASS,Point Shape Ordinal,Point Shape Nominal,940,760,7.72346,ok
0,Ex03,B,1,FAIL,PASS,Point Shape Ordinal,Point Shape Nominal,1150,740,8.40095,ok
0,Ex03,B,2,FAIL,PASS,Point Shape Ordinal,Point Shape Nominal,1150,853,8.58548,ok
0,Ex03,B,3,FAIL,PASS,Point Shape Ordinal,Point Shape Nominal,1150,1318,13.26825,ok
0,Ex03,C,1,FAIL,FAIL,Point Shape Ordinal,Point Shape Ordinal,924,879,10.15191,ok
0,Ex03,C,2,FAIL,FAIL,Point Shape Ordinal,Point Shape Ordinal,924,1167,11.88723,ok
0,Ex03,C,3,FAIL,PASS,Point Shape Ordinal,Point Shape Nominal,924,472,4.91722,ok
0,Ex04,A,1,PASS,UNKNOWN,Point Value Ordinal,,912,822,9.01798,json
0,Ex04,A,2,PASS,PASS,Point Value Ordinal,Point ColourHue Ordinal,912,1101,11.11881,ok
0,Ex04,A,3,PASS,PASS,Point Value Ordinal,Point ColourHue Ordinal,912,2521,25.8822,ok
0,Ex04,B,1,PASS,PASS,Point Value Ordinal,Point ColourHue Nominal,1122,1181,13.17123,ok
0,Ex04,B,2,PASS,FAIL,Point Value Ordinal,Point ColourHue Ordinal,1122,1709,17.52042,ok
0,Ex04,B,3,PASS,FAIL,Point Value Ordinal,Point ColourHue Ordinal,1122,1511,15.46264,ok
0,Ex04,C,1,PASS,PASS,Point Value Ordinal,Point ColourHue Nominal,896,770,8.85161,ok
0,Ex04,C,2,PASS,PASS,Point Value Ordinal,Point Value Ordinal,896,1167,11.93126,ok
0,Ex04,C,3,PASS,PASS,Point Value Ordinal,Point ColourHue Nominal,896,847,8.62906,ok
0,Ex05,A,1,FAIL,FAIL,Point ColourHue Quantitative,Point Size Quantitative | Point ColourHue Quantitative,912,2687,28.06029,ok
0,Ex05,A,2,FAIL,FAIL,Point ColourHue Quantitative,Point Size Quantitative | Point ColourHue Quantitative,912,1644,16.45897,ok
0,Ex05,A,3,FAIL,PASS,Point ColourHue Quantitative,Point Size Quantitative | Point ColourHue Quantitative,912,892,9.30077,ok
0,Ex05,B,1,FAIL,PASS,Point ColourHue Quantitative,Point Size Quantitative | Point ColourHue Nominal,1122,2097,22.6954,ok
0,Ex05,B,2,FAIL,FAIL,Point ColourHue Quantitative,Point Size Quantitative | Point ColourHue Quantitative,1122,3074,31.63582,ok
0,Ex05,B,3,FAIL,FAIL,Point ColourHue Quantitative,Point Size Quantitative | Point ColourHue Quantitative,1122,2200,22.74096,ok
0,Ex05,C,1,FAIL,FAIL,Point ColourHue Quantitative,Point Size Quantitative | Point ColourHue Quantitative,896,648,7.42653,ok
0,Ex05,C,2,FAIL,UNKNOWN,Point ColourHue Quantitative,Point Size Quantitative | Point ColourHue Unknown,896,1601,16.1962,ok
0,Ex05,C,3,FAIL,FAIL,Point ColourHue Quantitative,Point Size Quantitative | Point ColourHue Quantitative,896,899,8.97814,ok
0,Ex06,A,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,940,636,7.14339,ok
0,Ex06,A,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,940,665,7.01038,ok
0,Ex06,A,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,940,574,5.75153,ok
0,Ex06,B,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1150,642,7.04071,ok
0,Ex06,B,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1150,605,6.18852,ok
0,Ex06,B,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1150,588,5.82945,ok
0,Ex06,C,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,924,380,4.81437,ok
0,Ex06,C,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,924,375,4.03534,ok
0,Ex06,C,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,924,358,3.87976,ok
0,Ex07,A,1,FAIL,PASS,Point ColourHue Cyclic,Point ColourHue Cyclic,940,793,8.67845,ok
0,Ex07,A,2,FAIL,PASS,Point ColourHue Cyclic,Point ColourHue Cyclic,940,934,9.41668,ok
0,Ex07,A,3,FAIL,PASS,Point ColourHue Cyclic,Point ColourHue Cyclic,940,478,4.97212,ok
0,Ex07,B,1,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1150,1656,17.17326,ok
0,Ex07,B,2,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1150,1023,9.97289,ok
0,Ex07,B,3,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1150,1206,12.02941,ok
0,Ex07,C,1,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,924,373,4.75193,ok
0,Ex07,C,2,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,924,439,4.42219,ok
0,Ex07,C,3,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,924,457,4.6708,ok
0,Ex08,A,1,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,912,666,7.5038,ok
0,Ex08,A,2,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,912,685,6.84914,ok
0,Ex08,A,3,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,912,572,5.76084,ok
0,Ex08,B,1,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1122,622,7.07689,ok
0,Ex08,B,2,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1122,499,5.14647,ok
0,Ex08,B,3,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1122,552,5.72707,ok
0,Ex08,C,1,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,896,421,5.17018,ok
0,Ex08,C,2,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,896,426,4.41385,ok
0,Ex08,C,3,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,896,438,4.57881,ok
0,bertin1,A,1,FAIL,PASS,Point Shape Quantitative,Point Shape Quantitative,1424,1010,10.63488,ok
0,bertin1,A,2,FAIL,PASS,Point Shape Quantitative,Point Shape Quantitative,1424,1222,12.45798,ok
0,bertin1,A,3,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1424,1507,15.56181,ok
0,bertin1,B,1,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1634,2201,22.98672,ok
0,bertin1,B,2,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1634,2612,27.73867,ok
0,bertin1,B,3,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1634,2018,20.8285,ok
0,bertin1,C,1,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1408,802,9.76621,ok
0,bertin1,C,2,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1408,913,9.52757,ok
0,bertin1,C,3,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1408,579,6.2776,ok
0,bertin2,A,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1456,605,6.43154,ok
0,bertin2,A,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1456,555,5.88747,ok
0,bertin2,A,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1456,525,5.55659,ok
0,bertin2,B,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1666,616,8.28728,ok
0,bertin2,B,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1666,529,5.78244,ok
0,bertin2,B,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1666,584,6.23767,ok
0,bertin2,C,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1440,474,6.55682,ok
0,bertin2,C,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1440,464,5.07953,ok
0,bertin2,C,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1440,455,5.20862,ok
1,Ex05,B,1,FAIL,PASS,Point ColourHue Quantitative,Point Size Quantitative,1659,1001,13.68685,ok
1,Ex05,A,1,FAIL,FAIL,Point ColourHue Quantitative,Point Size Quantitative | Point ColourHue Quantitative,1475,1359,20.29530,ok
1,Ex05,C,1,FAIL,FAIL,Point ColourHue Quantitative,Point Size Quantitative | Point ColourHue Quantitative,1458,1231,16.83302,ok
1,Ex03,B,1,FAIL,FAIL,Point Shape Ordinal,Point Shape Ordinal,1639,890,12.26338,ok
1,Ex03,C,1,FAIL,FAIL,Point Shape Ordinal,Point Shape Ordinal,1438,237,3.68314,ok
1,Ex03,A,1,FAIL,FAIL,Point Shape Ordinal,Point Shape Ordinal,1455,1188,20.43264,ok
1,Ex07,B,1,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1659,916,12.52224,ok
1,Ex07,A,1,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1475,1105,14.95547,ok
1,Ex07,C,1,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1458,240,3.70527,ok
1,Ex08,B,1,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1659,393,5.62592,ok
1,Ex08,A,1,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1475,406,5.49252,ok
1,Ex08,C,1,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1458,176,2.72113,ok
1,Ex06,C,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1458,163,2.78379,ok
1,Ex06,A,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1475,328,4.53217,ok
1,Ex06,B,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1659,358,5.15583,ok
1,Ex04,A,1,PASS,PASS,Point Value Ordinal,Point Value Ordinal,1475,678,8.62106,ok
1,Ex04,B,1,PASS,FAIL,Point Value Ordinal,Point ColourHue Ordinal,1659,499,6.09920,ok
1,Ex04,C,1,PASS,PASS,Point Value Ordinal,Point ColourHue Nominal,1458,415,5.43346,ok
1,bertin1,C,1,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1768,1450,19.67377,ok
1,bertin1,A,1,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1785,1830,25.37457,ok
1,bertin1,B,1,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1969,3451,50.09355,ok
1,Ex02,B,1,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1659,312,4.62977,ok
1,Ex02,C,1,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1458,150,2.53941,ok
1,Ex02,A,1,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1475,304,4.26899,ok
1,Ex01,B,1,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1659,786,10.33948,ok
1,Ex01,A,1,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1475,469,6.42431,ok
1,Ex01,C,1,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1458,227,3.47013,ok
1,bertin2,C,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1768,248,4.21521,ok
1,bertin2,B,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1969,418,5.90979,ok
1,bertin2,A,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1785,447,6.44152,ok
1,bertin2,C,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1768,319,4.69639,ok
1,bertin2,A,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1785,486,7.13611,ok
1,bertin2,B,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1969,1251,14.91644,ok
1,Ex04,C,2,PASS,PASS,Point Value Ordinal,Point Value Ordinal,1458,789,8.68747,ok
1,Ex04,A,2,PASS,PASS,Point Value Ordinal,Point Value Ordinal,1475,905,9.87885,ok
1,Ex04,B,2,PASS,FAIL,Point Value Ordinal,Point ColourHue Ordinal,1659,1555,18.87327,ok
1,Ex03,A,2,FAIL,FAIL,Point Shape Ordinal,Point Shape Ordinal,1455,2416,29.39179,ok
1,Ex03,C,2,FAIL,PASS,Point Shape Ordinal,Point Shape Nominal,1438,242,3.30125,ok
1,Ex03,B,2,FAIL,FAIL,Point Shape Ordinal,Point Shape Ordinal,1639,769,8.35358,ok
1,Ex08,C,2,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1458,186,2.64096,ok
1,Ex08,B,2,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1659,434,5.24913,ok
1,Ex08,A,2,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1475,469,6.49553,ok
1,Ex01,B,2,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1659,701,11.28445,ok
1,Ex01,C,2,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1458,235,3.20440,ok
1,Ex01,A,2,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1475,661,7.81214,ok
1,Ex07,B,2,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1659,927,10.89425,ok
1,Ex07,C,2,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1458,253,3.35055,ok
1,Ex07,A,2,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1475,1627,17.39073,ok
1,Ex06,C,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1458,171,2.46390,ok
1,Ex06,B,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1659,405,4.96382,ok
1,Ex06,A,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1475,278,3.66511,ok
1,bertin1,B,2,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1969,1553,18.03177,ok
1,bertin1,A,2,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1785,2264,24.56074,ok
1,bertin1,C,2,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1768,5211,58.25253,ok
1,Ex02,C,2,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1458,151,2.59574,ok
1,Ex02,A,2,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1475,281,3.81176,ok
1,Ex02,B,2,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1659,382,4.98251,ok
1,Ex05,A,2,FAIL,FAIL,Point ColourHue Quantitative,Point Size Quantitative | Point ColourHue Quantitative,1475,6097,71.92647,ok
1,Ex05,C,2,FAIL,FAIL,Point ColourHue Quantitative,Point Size Quantitative | Point ColourHue Quantitative,1458,377,4.82180,ok
1,Ex05,B,2,FAIL,PASS,Point ColourHue Quantitative,Point Size Quantitative,1659,3290,37.01801,ok
1,Ex05,B,3,FAIL,PASS,Point ColourHue Quantitative,Point Size Quantitative,1659,2263,24.45937,ok
1,Ex05,C,3,FAIL,FAIL,Point ColourHue Quantitative,Point Size Quantitative | Point ColourHue Quantitative,1458,2115,24.71196,ok
1,Ex05,A,3,FAIL,FAIL,Point ColourHue Quantitative,Point Size Quantitative | Point ColourHue Quantitative,1475,1187,13.08999,ok
1,Ex03,B,3,FAIL,FAIL,Point Shape Ordinal,Point Shape Ordinal,1639,773,8.68095,ok
1,Ex03,C,3,FAIL,FAIL,Point Shape Ordinal,Point Shape Ordinal,1438,212,2.79323,ok
1,Ex03,A,3,FAIL,FAIL,Point Shape Ordinal,Point Shape Ordinal,1455,1963,18.28458,ok
1,Ex08,C,3,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1458,147,1.94399,ok
1,Ex08,B,3,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1659,350,3.58766,ok
1,Ex08,A,3,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1475,362,3.68031,ok
1,Ex04,A,3,PASS,PASS,Point Value Ordinal,Point ColourHue Nominal,1475,437,4.34745,ok
1,Ex04,B,3,PASS,PASS,Point Value Ordinal,Point Value Ordinal,1659,530,5.13757,ok
1,Ex04,C,3,PASS,PASS,Point Value Ordinal,Point ColourHue Nominal,1458,343,4.64784,ok
1,bertin1,A,3,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1785,4940,47.67877,ok
1,bertin1,C,3,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1768,3696,36.93088,ok
1,bertin1,B,3,FAIL,FAIL,Point Shape Quantitative,Point Shape Quantitative,1969,4095,43.34479,ok
1,bertin2,C,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1768,247,3.42003,ok
1,bertin2,B,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1969,435,4.54272,ok
1,bertin2,A,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1785,585,5.86091,ok
1,Ex07,A,3,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1475,2849,28.70317,ok
1,Ex07,C,3,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1458,181,2.56704,ok
1,Ex07,B,3,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1659,670,7.48951,ok
1,Ex02,B,3,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1659,290,3.66086,ok
1,Ex02,C,3,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1458,168,2.43064,ok
1,Ex02,A,3,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1475,286,3.58675,ok
1,Ex06,A,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1475,399,4.76216,ok
1,Ex06,C,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1458,176,2.45014,ok
1,Ex06,B,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1659,305,3.63026,ok
1,Ex01,C,3,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1458,347,4.14835,ok
1,Ex01,A,3,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1475,523,6.03140,ok
1,Ex01,B,3,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1659,614,7.04484,ok`;
