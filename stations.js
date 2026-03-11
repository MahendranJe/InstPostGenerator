// Comprehensive Indian Railway Station Codes with Tamil Names
// tam = Tamil name shown on generated post
const STATION_DATA = [
// ===== TAMIL NADU =====
{code:'MAS',name:'Chennai Central',tam:'சென்னை சென்ட்ரல்'},{code:'MS',name:'Chennai Egmore',tam:'சென்னை எழும்பூர்'},{code:'TBM',name:'Chennai Beach',tam:'சென்னை பீச்'},{code:'MSEC',name:'Chennai Park',tam:'சென்னை பார்க்'},{code:'PER',name:'Chennai Perambur',tam:'சென்னை பெரம்பூர்'},
{code:'RPM',name:'Royapuram',tam:'இராயபுரம்'},{code:'WS',name:'Washermanpet',tam:'வண்ணாரப்பேட்டை'},{code:'VLK',name:'Villivakkam',tam:'வில்லிவாக்கம்'},{code:'ABU',name:'Ambattur',tam:'அம்பத்தூர்'},{code:'AVD',name:'Avadi',tam:'ஆவடி'},
{code:'TRL',name:'Tiruvallur',tam:'திருவள்ளூர்'},{code:'AKK',name:'Arakkonam',tam:'அரக்கோணம்'},{code:'AJJ',name:'Arakkonam',tam:'அரக்கோணம்'},{code:'KPD',name:'Katpadi',tam:'காத்பாடி'},{code:'VLR',name:'Vellore',tam:'வேலூர்'},
{code:'JTJ',name:'Jolarpettai',tam:'ஜோலார்பேட்டை'},{code:'SA',name:'Salem',tam:'சேலம்'},{code:'SLGO',name:'Salem Town',tam:'சேலம் டவுன்'},{code:'ED',name:'Erode',tam:'ஈரோடு'},
{code:'CBE',name:'Coimbatore',tam:'கோயம்புத்தூர்'},{code:'CBNS',name:'Coimbatore North',tam:'கோயம்புத்தூர் நார்த்'},{code:'POY',name:'Podanur',tam:'போடனூர்'},{code:'TUP',name:'Tiruppur',tam:'திருப்பூர்'},
{code:'PBR',name:'Pollachi',tam:'பொள்ளாச்சி'},{code:'UDM',name:'Udumalaipettai',tam:'உடுமலைப்பேட்டை'},{code:'OTP',name:'Ottapalam',tam:'ஒட்டப்பாளம்'},{code:'PLY',name:'Palani',tam:'பழனி'},
{code:'MDU',name:'Madurai',tam:'மதுரை'},{code:'KDL',name:'Kodaikanal Road',tam:'கொடைக்கானல் ரோடு'},{code:'DG',name:'Dindigul',tam:'திண்டுக்கல்'},{code:'TJ',name:'Thanjavur',tam:'தஞ்சாவூர்'},
{code:'TPJ',name:'Tiruchchirapalli',tam:'திருச்சிராப்பள்ளி'},{code:'TPJN',name:'Tiruchchirapalli Fort',tam:'திருச்சி கோட்டை'},{code:'SRG',name:'Srirangam',tam:'ஸ்ரீரங்கம்'},
{code:'KRR',name:'Karur',tam:'கரூர்'},{code:'MEJ',name:'Manaparai',tam:'மணப்பாறை'},{code:'VRI',name:'Virudhachalam',tam:'விருத்தாசலம்'},{code:'VM',name:'Villupuram',tam:'விழுப்புரம்'},
{code:'TVP',name:'Tiruvannamalai',tam:'திருவண்ணாமலை'},{code:'TLPR',name:'Tirupattur',tam:'திருப்பத்தூர்'},{code:'VN',name:'Vaniyambadi',tam:'வாணியம்பாடி'},{code:'AB',name:'Ambur',tam:'ஆம்பூர்'},
{code:'CGL',name:'Chengalpattu',tam:'செங்கல்பட்டு'},{code:'MBM',name:'Madurantakam',tam:'மதுராந்தகம்'},{code:'TKM',name:'Tindivanam',tam:'திண்டிவனம்'},{code:'PME',name:'Pondicherry',tam:'புதுச்சேரி'},
{code:'CDMR',name:'Cuddalore Port',tam:'கடலூர் போர்ட்'},{code:'CUPJ',name:'Cuddalore',tam:'கடலூர்'},{code:'MLR',name:'Mayiladuthurai',tam:'மயிலாடுதுறை'},{code:'TFE',name:'Thiruvarur',tam:'திருவாரூர்'},
{code:'NLR',name:'Nagapattinam',tam:'நாகப்பட்டினம்'},{code:'VEL',name:'Velankanni',tam:'வேளாங்கன்னி'},{code:'KQN',name:'Karaikal',tam:'காரைக்கால்'},
{code:'TEN',name:'Tirunelveli',tam:'திருநெல்வேலி'},{code:'TNP',name:'Tirunelveli Palayamkottai',tam:'பாளையங்கோட்டை'},{code:'NCJ',name:'Nagercoil',tam:'நாகர்கோவில்'},{code:'NCT',name:'Nagercoil Town',tam:'நாகர்கோவில் டவுன்'},
{code:'KZK',name:'Kanyakumari',tam:'கன்னியாகுமரி'},{code:'CVP',name:'Kovilpatti',tam:'கோவில்பட்டி'},{code:'STR',name:'Sattur',tam:'சாத்தூர்'},{code:'VPT',name:'Virudhunagar',tam:'விருதுநகர்'},
{code:'APK',name:'Aruppukkottai',tam:'அருப்புக்கோட்டை'},{code:'MNM',name:'Manamadurai',tam:'மானாமதுரை'},{code:'SVG',name:'Sivaganga',tam:'சிவகங்கை'},{code:'KKDI',name:'Karaikudi',tam:'காரைக்குடி'},
{code:'PDK',name:'Pudukkottai',tam:'புதுக்கோட்டை'},{code:'RMD',name:'Ramanathapuram',tam:'ராமநாதபுரம்'},{code:'RMM',name:'Rameswaram',tam:'ராமேஸ்வரம்'},
{code:'VKI',name:'Vanchi Maniyachi',tam:'வாஞ்சி மணியாச்சி'},{code:'TSI',name:'Tenkasi',tam:'தென்காசி'},
{code:'SCT',name:'Sengottai',tam:'செங்கோட்டை'},{code:'SNKL',name:'Sankarankovil',tam:'சங்கரன்கோவில்'},{code:'SRNE',name:'Srivilliputhur',tam:'ஸ்ரீவில்லிபுத்தூர்'},
{code:'DPI',name:'Dharmapuri',tam:'தர்மபுரி'},{code:'HUR',name:'Hosur',tam:'ஓசூர்'},{code:'KGI',name:'Krishnagiri',tam:'கிருஷ்ணகிரி'},
{code:'ATR',name:'Attur',tam:'ஆத்தூர்'},{code:'SKN',name:'Sankari',tam:'சங்கரி'},{code:'RAS',name:'Rasipuram',tam:'ராசிபுரம்'},
{code:'NAM',name:'Namakkal',tam:'நாமக்கல்'},{code:'TIM',name:'Tiruchengode',tam:'திருச்செங்கோடு'},{code:'KKN',name:'Kumarapalayam',tam:'குமாரபாளையம்'},
{code:'GDY',name:'Gudiyatham',tam:'குடியாத்தம்'},{code:'STW',name:'Settipalli',tam:'செட்டிப்பள்ளி'},
{code:'TKL',name:'Tenkasi Courtallam',tam:'தென்காசி குற்றாலம்'},{code:'VDD',name:'Vadakkankulam',tam:'வடக்கன்குளம்'},
{code:'CDM',name:'Chidambaram',tam:'சிதம்பரம்'},{code:'SRB',name:'Sirkazhi',tam:'சீர்காழி'},{code:'MV',name:'Mayuram',tam:'மயிலாடுதுறை'},
{code:'KMU',name:'Kumbakonam',tam:'கும்பகோணம்'},{code:'AAT',name:'Aduthurai',tam:'ஆடுதுறை'},{code:'PTS',name:'Papanasam',tam:'பாபநாசம்'},
{code:'TUG',name:'Thuvarankurichi',tam:'துவரன்குறிச்சி'},{code:'MTU',name:'Mettupalayam',tam:'மேட்டுப்பாளையம்'},
{code:'CNRO',name:'Coonoor',tam:'குன்னூர்'},{code:'OTM',name:'Ooty (Udagamandalam)',tam:'உதகமண்டலம்'},
{code:'MTP',name:'Mettupalayam',tam:'மேட்டுப்பாளையம்'},{code:'MXR',name:'Mukkudal',tam:'முக்குடல்'},
{code:'KNY',name:'Kayattar',tam:'கயத்தார்'},{code:'AOV',name:'Alangulam',tam:'ஆலங்குளம்'},
{code:'VK',name:'Valliyur',tam:'வள்ளியூர்'},{code:'ABI',name:'Ambasamudram',tam:'அம்பாசமுத்திரம்'},
{code:'TTR',name:'Tottiyam',tam:'தொட்டியம்'},{code:'MQL',name:'Musiri',tam:'முசிறி'},{code:'LGD',name:'Lalgudi',tam:'லால்குடி'},
{code:'UYN',name:'Uthangarai',tam:'உத்தங்கரை'},{code:'HPCJ',name:'Hosur',tam:'ஓசூர்'},
{code:'SVKS',name:'Sivakasi',tam:'சிவகாசி'},{code:'SPE',name:'Sriperumbudur',tam:'ஸ்ரீபெரும்புதூர்'},
{code:'NGPN',name:'Nagapattinam',tam:'நாகப்பட்டினம்'},{code:'TVR',name:'Thiruvarur',tam:'திருவாரூர்'},
{code:'SKT',name:'Sankaridrug',tam:'சங்கரிதுர்க்'},{code:'VG',name:'Vriddhachalam',tam:'விருத்தாசலம்'},

// ===== KERALA =====
{code:'TVC',name:'Thiruvananthapuram Central',tam:'திருவனந்தபுரம்'},{code:'TVCY',name:'Thiruvananthapuram Kochuveli',tam:'கொச்சுவேலி'},
{code:'QLN',name:'Kollam',tam:'கொல்லம்'},{code:'KTYM',name:'Kottayam',tam:'கோட்டயம்'},{code:'ALLP',name:'Alappuzha',tam:'ஆலப்புழா'},
{code:'ERS',name:'Ernakulam',tam:'எர்ணாகுளம்'},{code:'ERN',name:'Ernakulam Town',tam:'எர்ணாகுளம் டவுன்'},{code:'AWY',name:'Aluva',tam:'ஆலுவா'},
{code:'TCR',name:'Thrissur',tam:'திருச்சூர்'},{code:'PGT',name:'Palakkad',tam:'பாலக்காடு'},{code:'PGTN',name:'Palakkad Town',tam:'பாலக்காடு டவுன்'},
{code:'SRR',name:'Shoranur',tam:'ஷொரனூர்'},{code:'TIR',name:'Tirur',tam:'திரூர்'},{code:'TA',name:'Tanur',tam:'தனூர்'},
{code:'CLT',name:'Kozhikode',tam:'கோழிக்கோடு'},{code:'KGQ',name:'Kasaragod',tam:'காசர்கோடு'},{code:'CAN',name:'Kannur',tam:'கண்ணூர்'},
{code:'PAY',name:'Payyanur',tam:'பய்யன்னூர்'},{code:'TLY',name:'Thalassery',tam:'தலைச்சேரி'},{code:'VAT',name:'Vatakara',tam:'வடகரா'},
{code:'PNR',name:'Punalur',tam:'புனலூர்'},{code:'TRVL',name:'Chengannur',tam:'செங்கன்னூர்'},{code:'KTU',name:'Kottarakkara',tam:'கொட்டாரக்கரா'},
{code:'CKI',name:'Kayankulam',tam:'கயங்குளம்'},{code:'MVK',name:'Mavelikara',tam:'மாவேலிக்கரா'},
{code:'NLE',name:'Nileshwaram',tam:'நீலேஸ்வரம்'},{code:'KZE',name:'Kanhangad',tam:'கன்ஹங்காடு'},
{code:'MAQ',name:'Mangaluru Central',tam:'மங்களூர்'},{code:'MAJN',name:'Mangaluru',tam:'மங்களூர்'},
{code:'GUR',name:'Guruvayur',tam:'குருவாயூர்'},{code:'IPL',name:'Irinjalakuda',tam:'இரிஞ்சாலக்குடா'},

// ===== KARNATAKA =====
{code:'SBC',name:'Bengaluru City',tam:'பெங்களூர்'},{code:'BNC',name:'Bengaluru',tam:'பெங்களூர்'},{code:'BAND',name:'Banaswadi',tam:'பனஸ்வாடி'},
{code:'YPR',name:'Yesvantpur',tam:'யேஸ்வந்தபுர்'},{code:'KJM',name:'Krishnarajapuram',tam:'கிருஷ்ணராஜபுரம்'},
{code:'MYS',name:'Mysuru',tam:'மைசூர்'},{code:'ASK',name:'Arsikere',tam:'அர்சிகேரே'},{code:'HAS',name:'Hassan',tam:'ஹாசன்'},
{code:'UBL',name:'Hubballi',tam:'ஹூப்பள்ளி'},{code:'DWR',name:'Dharwad',tam:'தார்வாட்'},{code:'GDG',name:'Gadag',tam:'கடக்'},
{code:'BJP',name:'Bijapur',tam:'பிஜாப்பூர்'},{code:'BGK',name:'Bagalkot',tam:'பாகல்கோட்'},{code:'BA',name:'Ballari',tam:'பெல்லாரி'},
{code:'GTL',name:'Guntakal',tam:'குண்டக்கல்'},{code:'HPT',name:'Hosapete',tam:'ஹொசபேட்'},
{code:'RNG',name:'Raichur',tam:'ராய்ச்சூர்'},{code:'GR',name:'Gulbarga (Kalaburagi)',tam:'கலபுரகி'},
{code:'SBGA',name:'Shivamogga Town',tam:'சிவமொக்கா'},{code:'DVG',name:'Davangere',tam:'தாவணகெரே'},
{code:'TK',name:'Tumkur',tam:'துமக்கூர்'},{code:'MDB',name:'Mandya',tam:'மண்டியா'},
{code:'BWT',name:'Bangarapet',tam:'பங்காரபேட்'},{code:'KSR',name:'Kolar',tam:'கோலார்'},
{code:'MRJ',name:'Miraj',tam:'மிரஜ்'},{code:'BGM',name:'Belagavi (Belgaum)',tam:'பெளகாவி'},
{code:'MLO',name:'Mangalore Central',tam:'மங்களூர்'},{code:'UBR',name:'Udupi',tam:'உடுப்பி'},

// ===== ANDHRA PRADESH =====
{code:'BZA',name:'Vijayawada',tam:'விஜயவாடா'},{code:'GNT',name:'Guntur',tam:'குண்டூர்'},{code:'VSKP',name:'Visakhapatnam',tam:'விசாகப்பட்டினம்'},
{code:'TPTY',name:'Tirupati',tam:'திருப்பதி'},{code:'RJY',name:'Rajahmundry',tam:'ராஜமகேந்திரவரம்'},{code:'SLO',name:'Samalkot',tam:'சாமர்லகோட்'},
{code:'BPP',name:'Bhimavaram Town',tam:'பீமவரம்'},{code:'BVRM',name:'Bhimavaram',tam:'பீமவரம்'},
{code:'OGL',name:'Ongole',tam:'ஒங்கோல்'},{code:'NYN',name:'Nellore',tam:'நெல்லூர்'},{code:'GDR',name:'Gudur',tam:'கூடூர்'},
{code:'KRNL',name:'Kurnool City',tam:'கர்னூல்'},{code:'NDL',name:'Nandyal',tam:'நந்தியால்'},{code:'DMM',name:'Dharmavaram',tam:'தர்மவரம்'},{code:'ATP',name:'Anantapur',tam:'அனந்தபூர்'},
{code:'KKD',name:'Kakinada Town',tam:'காகிநாடா'},{code:'COA',name:'Kakinada Port',tam:'காகிநாடா போர்ட்'},
{code:'CLX',name:'Chirala',tam:'சீராலா'},{code:'TEL',name:'Tenali',tam:'தெனாலி'},
{code:'KDP',name:'Kadapa',tam:'கடப்பா'},{code:'EE',name:'Eluru',tam:'ஏலூர்'},{code:'NDD',name:'Nidadavolu',tam:'நிடதவோலு'},
{code:'SKM',name:'Srikakulam Road',tam:'ஸ்ரீகாகுளம்'},{code:'VZM',name:'Vizianagaram',tam:'விஜயநகரம்'},
{code:'HX',name:'Hindupur',tam:'இந்துபுரம்'},{code:'PUT',name:'Puttur',tam:'புத்தூர்'},{code:'RCF',name:'Renigunta',tam:'ரேணிகுண்டா'},

// ===== TELANGANA =====
{code:'SC',name:'Secunderabad',tam:'சிகந்தராபாத்'},{code:'HYB',name:'Hyderabad Deccan',tam:'ஹைதராபாத்'},
{code:'NZB',name:'Nizamabad',tam:'நிஜாமாபாத்'},{code:'WL',name:'Warangal',tam:'வாரங்கல்'},{code:'KZJ',name:'Kazipet',tam:'காஜிப்பேட்'},
{code:'KMT',name:'Khammam',tam:'கம்மம்'},{code:'MBNR',name:'Mahbubnagar',tam:'மகபூப்நகர்'},
{code:'RDM',name:'Ramagundam',tam:'ராமகுண்டம்'},{code:'NED',name:'Nanded',tam:'நாந்தேட்'},
{code:'BPQ',name:'Balharshah',tam:'பல்ஹர்ஷா'},{code:'KCF',name:'Kacheguda',tam:'கச்சிகுடா'},

// ===== DELHI & NCR =====
{code:'NDLS',name:'New Delhi',tam:'புது டெல்லி'},{code:'DLI',name:'Old Delhi',tam:'பழய டெல்லி'},{code:'NZM',name:'Hazrat Nizamuddin',tam:'ஹஸ்ரத் நிஜாமுத்தீன்'},
{code:'ANVT',name:'Anand Vihar Terminal',tam:'ஆனந்த் விஹார்'},{code:'DSA',name:'Delhi Sarai Rohilla',tam:'டெல்லி சராய் ரோஹில்லா'},
{code:'GZB',name:'Ghaziabad',tam:'காஜியாபாத்'},

// ===== UTTAR PRADESH =====
{code:'LKO',name:'Lucknow Charbagh',tam:'லக்னோ'},{code:'CNB',name:'Kanpur Central',tam:'கான்பூர்'},
{code:'ALD',name:'Prayagraj',tam:'பிரயாக்ராஜ்'},{code:'BSB',name:'Varanasi',tam:'வாரணாசி'},
{code:'GKP',name:'Gorakhpur',tam:'கோரக்பூர்'},{code:'AGC',name:'Agra',tam:'ஆக்ரா'},{code:'AF',name:'Agra Fort',tam:'ஆக்ரா கோட்டை'},
{code:'MTJ',name:'Mathura',tam:'மதுரா'},{code:'MB',name:'Moradabad',tam:'மொராதாபாத்'},{code:'BE',name:'Bareilly',tam:'பரேலி'},
{code:'JHS',name:'Jhansi',tam:'ஜான்சி'},{code:'AY',name:'Ayodhya',tam:'அயோத்தி'},
{code:'DDU',name:'Pt. Deen Dayal Upadhyaya',tam:'தீன் தயாள் உபாத்யாயா'},
{code:'SRE',name:'Saharanpur',tam:'சஹாரன்பூர்'},{code:'MRT',name:'Meerut City',tam:'மீரட்'},
{code:'AZA',name:'Aligarh',tam:'அலிகர்'},{code:'ETW',name:'Etawah',tam:'எட்டாவா'},
{code:'SLN',name:'Sultanpur',tam:'சுல்தான்பூர்'},{code:'GD',name:'Gonda',tam:'கொண்டா'},
{code:'TDL',name:'Tundla',tam:'துண்ட்லா'},{code:'BNZ',name:'Banaras',tam:'பனாரஸ்'},
{code:'HBJ',name:'Habibganj (Rani Kamlapati)',tam:'ராணி கமலாபதி'},

// ===== MAHARASHTRA =====
{code:'BCT',name:'Mumbai Central',tam:'மும்பை சென்ட்ரல்'},{code:'CSMT',name:'Chhatrapati Shivaji Maharaj',tam:'சத்ரபதி சிவாஜி'},
{code:'LTT',name:'Lokmanya Tilak',tam:'லோக்மான்ய திலக்'},{code:'DR',name:'Dadar',tam:'தாதர்'},
{code:'KYN',name:'Kalyan',tam:'கல்யாண்'},{code:'PNVL',name:'Panvel',tam:'பன்வேல்'},
{code:'TNA',name:'Thane',tam:'தானே'},{code:'PUNE',name:'Pune',tam:'புனே'},
{code:'NGP',name:'Nagpur',tam:'நாக்பூர்'},{code:'BSL',name:'Bhusaval',tam:'பூசவால்'},
{code:'AK',name:'Akola',tam:'அகோலா'},{code:'AWB',name:'Aurangabad',tam:'அவுரங்காபாத்'},
{code:'SUR',name:'Solapur',tam:'சோலாப்பூர்'},{code:'KOP',name:'Kolhapur',tam:'கோல்ஹாப்பூர்'},
{code:'NSK',name:'Nashik Road',tam:'நாசிக்'},{code:'JL',name:'Jalgaon',tam:'ஜல்காவ்'},{code:'MMR',name:'Manmad',tam:'மன்மாடு'},
{code:'LTUR',name:'Latur',tam:'லாத்தூர்'},{code:'WD',name:'Wardha',tam:'வார்தா'},{code:'G',name:'Gondia',tam:'கொண்டியா'},
{code:'CDD',name:'Chandrapur',tam:'சந்திரபூர்'},{code:'BDTS',name:'Bandra',tam:'பாந்திரா'},{code:'BO',name:'Borivali',tam:'போரிவலி'},{code:'VR',name:'Virar',tam:'விரார்'},

// ===== GUJARAT =====
{code:'ADI',name:'Ahmedabad',tam:'அகமதாபாத்'},{code:'BRC',name:'Vadodara',tam:'வடோதரா'},
{code:'ST',name:'Surat',tam:'சூரத்'},{code:'RJT',name:'Rajkot',tam:'ராஜ்கோட்'},
{code:'BVP',name:'Bhavnagar',tam:'பாவ்நகர்'},{code:'JND',name:'Junagadh',tam:'ஜுனாகத்'},
{code:'JAM',name:'Jamnagar',tam:'ஜாம்நகர்'},{code:'PBR',name:'Porbandar',tam:'போர்பந்தர்'},
{code:'GNC',name:'Gandhidham',tam:'காந்திதாம்'},{code:'MHD',name:'Mehsana',tam:'மெஹ்சானா'},
{code:'PNU',name:'Palanpur',tam:'பாலன்பூர்'},{code:'ANND',name:'Anand',tam:'ஆனந்த்'},
{code:'BH',name:'Bharuch',tam:'பரூச்'},{code:'BL',name:'Valsad',tam:'வல்சாட்'},
{code:'VGA',name:'Veraval',tam:'வேரவால்'},{code:'SUF',name:'Surendranagar',tam:'சுரேந்திரநகர்'},
{code:'OKA',name:'Okha',tam:'ஓகா'},{code:'DWK',name:'Dwarka',tam:'துவாரகை'},

// ===== RAJASTHAN =====
{code:'JP',name:'Jaipur',tam:'ஜெய்ப்பூர்'},{code:'AII',name:'Ajmer',tam:'அஜ்மீர்'},
{code:'UDZ',name:'Udaipur City',tam:'உதய்பூர்'},{code:'JU',name:'Jodhpur',tam:'ஜோத்பூர்'},
{code:'BKN',name:'Bikaner',tam:'பிகானேர்'},{code:'KTT',name:'Kota',tam:'கோட்டா'},
{code:'SWM',name:'Sawai Madhopur',tam:'சவாய் மாதோபூர்'},{code:'DMO',name:'Abu Road',tam:'அபு ரோடு'},
{code:'BME',name:'Barmer',tam:'பார்மேர்'},{code:'JAT',name:'Jaisalmer',tam:'ஜெய்சல்மேர்'},
{code:'COR',name:'Chittorgarh',tam:'சித்தோர்கர்'},{code:'ALR',name:'Alwar',tam:'அல்வார்'},
{code:'RTI',name:'Ratlam',tam:'ராத்லாம்'},

// ===== MADHYA PRADESH =====
{code:'BPL',name:'Bhopal',tam:'போபால்'},{code:'JBP',name:'Jabalpur',tam:'ஜபல்பூர்'},
{code:'GWL',name:'Gwalior',tam:'குவாலியர்'},{code:'INDB',name:'Indore',tam:'இந்தோர்'},
{code:'UJN',name:'Ujjain',tam:'உஜ்ஜைன்'},{code:'KNW',name:'Khandwa',tam:'கண்ட்வா'},
{code:'SEO',name:'Satna',tam:'சத்னா'},{code:'RWL',name:'Rewa',tam:'ரேவா'},
{code:'ET',name:'Itarsi',tam:'இட்டார்சி'},{code:'BINA',name:'Bina',tam:'பீனா'},
{code:'KTE',name:'Katni',tam:'கட்னி'},{code:'SGO',name:'Sagar',tam:'சாகர்'},

// ===== WEST BENGAL =====
{code:'HWH',name:'Howrah',tam:'ஹவுரா'},{code:'KOAA',name:'Kolkata',tam:'கொல்கத்தா'},{code:'SDAH',name:'Sealdah',tam:'சீல்தா'},
{code:'BWN',name:'Barddhaman',tam:'பர்த்வான்'},{code:'DGR',name:'Durgapur',tam:'துர்காபுர்'},
{code:'ASN',name:'Asansol',tam:'ஆசன்சால்'},{code:'NHT',name:'New Jalpaiguri',tam:'நியூ ஜல்பாய்குரி'},
{code:'KGP',name:'Kharagpur',tam:'கரக்பூர்'},{code:'MLDT',name:'Malda Town',tam:'மால்டா'},
{code:'SRC',name:'Santragachi',tam:'சாந்தராகாச்சி'},{code:'BDC',name:'Bandel',tam:'பாண்டேல்'},

// ===== BIHAR =====
{code:'PNBE',name:'Patna',tam:'பாட்னா'},{code:'DNR',name:'Danapur',tam:'தானாபூர்'},
{code:'MFP',name:'Muzaffarpur',tam:'முஜாபர்பூர்'},{code:'BGP',name:'Bhagalpur',tam:'பாகல்பூர்'},
{code:'GYA',name:'Gaya',tam:'கயா'},{code:'DBG',name:'Darbhanga',tam:'தர்பங்கா'},
{code:'SPJ',name:'Samastipur',tam:'சமஸ்திபூர்'},{code:'KIR',name:'Katihar',tam:'கடிஹார்'},
{code:'HJP',name:'Hajipur',tam:'ஹாஜிபூர்'},{code:'BJU',name:'Barauni',tam:'பரவுனி'},
{code:'ARA',name:'Ara',tam:'ஆரா'},{code:'BXR',name:'Buxar',tam:'பக்சர்'},
{code:'CPR',name:'Chhapra',tam:'சப்ரா'},{code:'SV',name:'Siwan',tam:'சிவான்'},

// ===== JHARKHAND =====
{code:'RNC',name:'Ranchi',tam:'ராஞ்சி'},{code:'HTE',name:'Hatia',tam:'ஹடியா'},
{code:'TATA',name:'Tatanagar',tam:'டாடாநகர்'},{code:'DHN',name:'Dhanbad',tam:'தன்பாத்'},
{code:'JSG',name:'Jamshedpur',tam:'ஜம்ஷெட்பூர்'},{code:'GMO',name:'Gomoh',tam:'கோமோ'},
{code:'BKO',name:'Bokaro Steel City',tam:'பொகாரோ'},{code:'DGF',name:'Deoghar',tam:'தேவகர்'},

// ===== ODISHA =====
{code:'BBS',name:'Bhubaneswar',tam:'புவனேஸ்வர்'},{code:'CTC',name:'Cuttack',tam:'கட்டக்'},
{code:'PURI',name:'Puri',tam:'புரி'},{code:'SBP',name:'Sambalpur',tam:'சம்பல்பூர்'},
{code:'ROU',name:'Rourkela',tam:'ரூர்கேலா'},{code:'BHC',name:'Balasore',tam:'பாலசோர்'},
{code:'BRGA',name:'Berhampur',tam:'பிரம்மபூர்'},{code:'KUR',name:'Khurda Road',tam:'குர்தா ரோடு'},
{code:'RYGS',name:'Rayagada',tam:'ராயகடா'},

// ===== CHHATTISGARH =====
{code:'BSP',name:'Bilaspur',tam:'பிலாஸ்பூர்'},{code:'R',name:'Raipur',tam:'ராய்பூர்'},
{code:'DURG',name:'Durg',tam:'துர்க்'},{code:'RIG',name:'Raigarh',tam:'ராய்கர்'},
{code:'KRBA',name:'Korba',tam:'கொர்பா'},{code:'JGDP',name:'Jagdalpur',tam:'ஜக்தல்பூர்'},

// ===== PUNJAB =====
{code:'ASR',name:'Amritsar',tam:'அமிர்தசரஸ்'},{code:'JRC',name:'Jalandhar City',tam:'ஜலந்தர்'},
{code:'LDH',name:'Ludhiana',tam:'லூதியானா'},{code:'PTK',name:'Pathankot',tam:'பதான்கோட்'},
{code:'FZP',name:'Firozpur',tam:'ஃபிரோஸ்பூர்'},{code:'BTI',name:'Bhatinda',tam:'பாட்டிண்டா'},{code:'PTA',name:'Patiala',tam:'பட்டியாலா'},

// ===== HARYANA =====
{code:'CDG',name:'Chandigarh',tam:'சண்டிகர்'},{code:'AMB',name:'Ambala',tam:'அம்பாலா'},
{code:'KUN',name:'Kurukshetra',tam:'குருக்ஷேத்ரா'},{code:'PNP',name:'Panipat',tam:'பானிபட்'},
{code:'ROK',name:'Rohtak',tam:'ரோஹ்தக்'},{code:'HSR',name:'Hisar',tam:'ஹிசார்'},
{code:'SNP',name:'Sonepat',tam:'சோனிபட்'},{code:'RWR',name:'Rewari',tam:'ரேவாரி'},

// ===== UTTARAKHAND =====
{code:'DDN',name:'Dehradun',tam:'டேராடூன்'},{code:'HW',name:'Haridwar',tam:'ஹரித்வார்'},
{code:'RK',name:'Rishikesh',tam:'ரிஷிகேஷ்'},{code:'HLD',name:'Haldwani',tam:'ஹல்த்வானி'},{code:'KGM',name:'Kathgodam',tam:'காத்கோடம்'},

// ===== HIMACHAL PRADESH =====
{code:'SMNR',name:'Shimla',tam:'சிம்லா'},{code:'KLM',name:'Kalka',tam:'கல்கா'},

// ===== JAMMU & KASHMIR =====
{code:'JAT',name:'Jammu Tawi',tam:'ஜம்மு தாவி'},{code:'SVDK',name:'Shri Mata Vaishno Devi Katra',tam:'வைஷ்ணோ தேவி கட்ரா'},
{code:'UDMP',name:'Udhampur',tam:'உதம்பூர்'},

// ===== ASSAM & NORTHEAST =====
{code:'GHY',name:'Guwahati',tam:'குவாஹாட்டி'},{code:'KYQ',name:'Kamakhya',tam:'காமாக்யா'},
{code:'DPR',name:'Dibrugarh',tam:'திப்ருகர்'},{code:'TNI',name:'Tinsukia',tam:'டின்சுகியா'},
{code:'LMG',name:'Lumding',tam:'லும்டிங்'},{code:'RNY',name:'Rangiya',tam:'ரங்கியா'},
{code:'SCL',name:'Silchar',tam:'சில்சார்'},{code:'AGTL',name:'Agartala',tam:'அகர்தலா'},
{code:'DGI',name:'Dimapur',tam:'திமாபூர்'},

// ===== GOA =====
{code:'MAO',name:'Madgaon',tam:'மடகான்'},{code:'KRMI',name:'Karmali',tam:'கர்மலி'},
{code:'THV',name:'Thivim',tam:'திவிம்'},{code:'VSG',name:'Vasco da Gama',tam:'வாஸ்கோ டா காமா'}
];
