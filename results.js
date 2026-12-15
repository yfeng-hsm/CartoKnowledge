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
1,Ex01,A,1,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1699,3222,15.46127,ok
1,Ex01,A,2,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1699,3222,15.46706,ok
1,Ex01,A,3,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1699,3222,15.37286,ok
1,Ex01,B,1,FAIL,UNKNOWN,Point Size Nominal,,1909,4096,19.7138,length
1,Ex01,B,2,FAIL,UNKNOWN,Point Size Nominal,,1909,4096,20.67545,length
1,Ex01,B,3,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1909,3609,17.86885,ok
1,Ex01,C,1,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1683,2580,12.54426,ok
1,Ex01,C,2,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1683,2580,12.43248,ok
1,Ex01,C,3,FAIL,FAIL,Point Size Nominal,Point Size Nominal,1683,2150,10.88244,ok
1,Ex02,A,1,PASS,UNKNOWN,Point ColourHue Nominal,,1699,4096,19.56171,length
1,Ex02,A,2,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1699,1717,8.38432,ok
1,Ex02,A,3,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1699,1781,8.92782,ok
1,Ex02,B,1,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1909,2718,13.1152,ok
1,Ex02,B,2,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1909,2718,13.12767,ok
1,Ex02,B,3,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1909,2718,13.02339,ok
1,Ex02,C,1,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1683,1463,7.31518,ok
1,Ex02,C,2,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1683,1463,7.32692,ok
1,Ex02,C,3,PASS,PASS,Point ColourHue Nominal,Point ColourHue Nominal,1683,1463,7.20962,ok
1,Ex03,A,1,FAIL,FAIL,Point Shape Ordinal,Point Shape Ordinal,1727,4010,19.55549,ok
1,Ex03,A,2,FAIL,UNKNOWN,Point Shape Ordinal,,1727,4096,21.40453,length
1,Ex03,A,3,FAIL,UNKNOWN,Point Shape Ordinal,,1727,4096,19.95342,length
1,Ex03,B,1,FAIL,UNKNOWN,Point Shape Ordinal,,1937,4096,19.9751,length
1,Ex03,B,2,FAIL,UNKNOWN,Point Shape Ordinal,,1937,4096,19.49808,length
1,Ex03,B,3,FAIL,UNKNOWN,Point Shape Ordinal,,1937,4096,20.40991,length
1,Ex03,C,1,FAIL,FAIL,Point Shape Ordinal,Point Shape Ordinal,1711,2479,12.29799,ok
1,Ex03,C,2,FAIL,FAIL,Point Shape Ordinal,Point Shape Ordinal,1711,3578,18.35016,ok
1,Ex03,C,3,FAIL,FAIL,Point Shape Ordinal,Point Shape Ordinal,1711,2137,10.64556,ok
1,Ex04,A,1,PASS,PASS,Point Value Ordinal,Point Value Ordinal,1699,3019,16.29617,ok
1,Ex04,A,2,PASS,UNKNOWN,Point Value Ordinal,,1699,4096,20.50942,length
1,Ex04,A,3,PASS,PASS,Point Value Ordinal,Point Value Ordinal,1699,3983,19.0866,ok
1,Ex04,B,1,PASS,PASS,Point Value Ordinal,Point Value Ordinal,1909,3175,16.04902,ok
1,Ex04,B,2,PASS,UNKNOWN,Point Value Ordinal,,1909,4096,19.95095,length
1,Ex04,B,3,PASS,UNKNOWN,Point Value Ordinal,,1909,4096,19.39813,length
1,Ex04,C,1,PASS,PASS,Point Value Ordinal,Point Value Ordinal,1683,2752,13.37944,ok
1,Ex04,C,2,PASS,PASS,Point Value Ordinal,Point Value Ordinal,1683,2576,12.62035,ok
1,Ex04,C,3,PASS,PASS,Point Value Ordinal,Point Value Ordinal,1683,2752,13.18418,ok
1,Ex05,A,1,FAIL,UNKNOWN,Point ColourHue Quantitative,,1699,4096,20.14936,length
1,Ex05,A,2,FAIL,UNKNOWN,Point ColourHue Quantitative,,1699,4096,19.54125,length
1,Ex05,A,3,FAIL,UNKNOWN,Point ColourHue Quantitative,,1699,4096,19.51412,length
1,Ex05,B,1,FAIL,UNKNOWN,Point ColourHue Quantitative,,1909,4096,19.84609,length
1,Ex05,B,2,FAIL,UNKNOWN,Point ColourHue Quantitative,,1909,4096,19.83706,length
1,Ex05,B,3,FAIL,UNKNOWN,Point ColourHue Quantitative,,1909,4096,19.42248,length
1,Ex05,C,1,FAIL,UNKNOWN,Point ColourHue Quantitative,,1683,4096,19.97132,length
1,Ex05,C,2,FAIL,UNKNOWN,Point ColourHue Quantitative,,1683,4096,19.76396,length
1,Ex05,C,3,FAIL,UNKNOWN,Point ColourHue Quantitative,,1683,4096,20.51421,length
1,Ex06,A,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1727,1659,8.36014,ok
1,Ex06,A,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1727,1719,10.01356,ok
1,Ex06,A,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1727,1790,8.88152,ok
1,Ex06,B,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1937,2653,12.79603,ok
1,Ex06,B,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1937,3490,16.98581,ok
1,Ex06,B,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1937,2653,12.74979,ok
1,Ex06,C,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1711,2260,11.18439,ok
1,Ex06,C,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1711,2260,10.94749,ok
1,Ex06,C,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1711,2257,11.11686,ok
1,Ex07,A,1,FAIL,PASS,Point ColourHue Cyclic,Point ColourHue Cyclic,1727,3095,15.17682,ok
1,Ex07,A,2,FAIL,PASS,Point ColourHue Cyclic,Point ColourHue Cyclic,1727,3095,14.77048,ok
1,Ex07,A,3,FAIL,PASS,Point ColourHue Cyclic,Point ColourHue Cyclic,1727,3095,15.10013,ok
1,Ex07,B,1,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1937,3798,19.17615,ok
1,Ex07,B,2,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1937,3798,18.09572,ok
1,Ex07,B,3,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1937,3649,17.39169,ok
1,Ex07,C,1,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1711,2521,12.40777,ok
1,Ex07,C,2,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1711,2521,12.24286,ok
1,Ex07,C,3,FAIL,FAIL,Point ColourHue Cyclic,Point ColourHue Cyclic,1711,2521,12.46922,ok
1,Ex08,A,1,PASS,UNKNOWN,Point Orientation Cyclic,,1699,4096,19.52554,length
1,Ex08,A,2,PASS,UNKNOWN,Point Orientation Cyclic,,1699,4096,21.96155,length
1,Ex08,A,3,PASS,UNKNOWN,Point Orientation Cyclic,,1699,4096,20.95841,length
1,Ex08,B,1,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1909,1518,7.66551,ok
1,Ex08,B,2,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1909,1405,6.89923,ok
1,Ex08,B,3,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1909,1405,7.01704,ok
1,Ex08,C,1,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1683,2600,12.71631,ok
1,Ex08,C,2,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1683,2077,10.02756,ok
1,Ex08,C,3,PASS,PASS,Point Orientation Cyclic,Point Orientation Cyclic,1683,2077,10.18432,ok
1,bertin1,A,1,FAIL,UNKNOWN,Point Shape Quantitative,,2211,4096,19.8042,length
1,bertin1,A,2,FAIL,UNKNOWN,Point Shape Quantitative,,2211,4096,19.71398,length
1,bertin1,A,3,FAIL,UNKNOWN,Point Shape Quantitative,,2211,4096,19.79458,length
1,bertin1,B,1,FAIL,UNKNOWN,Point Shape Quantitative,,2421,4096,20.27642,length
1,bertin1,B,2,FAIL,UNKNOWN,Point Shape Quantitative,,2421,4096,23.0233,length
1,bertin1,B,3,FAIL,UNKNOWN,Point Shape Quantitative,,2421,4096,19.83228,length
1,bertin1,C,1,FAIL,UNKNOWN,Point Shape Quantitative,,2195,4096,19.75855,length
1,bertin1,C,2,FAIL,UNKNOWN,Point Shape Quantitative,,2195,4096,19.75075,length
1,bertin1,C,3,FAIL,UNKNOWN,Point Shape Quantitative,,2195,4096,19.67853,length
1,bertin2,A,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,2243,1552,7.84576,ok
1,bertin2,A,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,2243,1552,8.04399,ok
1,bertin2,A,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,2243,1552,11.27178,ok
1,bertin2,B,1,PASS,UNKNOWN,Point Size Quantitative,,2453,4096,19.86381,length
1,bertin2,B,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,2453,1510,7.79731,ok
1,bertin2,B,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,2453,2687,13.23948,ok
1,bertin2,C,1,PASS,PASS,Point Size Quantitative,Point Size Quantitative,2227,1538,7.97065,ok
1,bertin2,C,2,PASS,PASS,Point Size Quantitative,Point Size Quantitative,2227,1538,7.73078,ok
1,bertin2,C,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,2227,1538,7.907,ok`;
