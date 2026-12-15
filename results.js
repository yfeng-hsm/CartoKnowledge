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
0,bertin2,C,3,PASS,PASS,Point Size Quantitative,Point Size Quantitative,1440,455,5.20862,ok`;
