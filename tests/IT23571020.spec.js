import { test, expect } from '@playwright/test';

const testScenarios = [
  //POSITIVE FUNCTIONAL TEST CASES

  //Accuracy Validation
  { id: 'Pos_Fun_0001', input: 'maalai nera vanakkangal ungalukkum ungal kudumpathinarukkum urithagaddum', expected: 'மாலை நேர வணக்கங்கள் உங்களுக்கும் உங்கள் குடும்பத்தினருக்கும் உரித்தாகட்டும்', covered: 'Greeting / Compound sentence / M / Accuracy check' },
  { id: 'Pos_Fun_0002', input: 'naan ungalaipp paarthu pala vaarangal aaginrathu, ungal sugayeenam kunamagivittathaa?', expected: 'நான் உங்களைப் பார்த்து பல வாரங்கள் ஆகின்றது, உங்கள் சுகயீனம் குணமாகிவிட்டதா?', covered: 'Daily usage / Interrogative / M / Accuracy validation' },
  { id: 'Pos_Fun_0003', input: 'naan naalaiya nerasoosiyaith therinthu kolvatharkaaga enathu nanpanukku message anuppinen', expected: 'நான் நாளைய நேரசூசியைத் தெரிந்து கொள்வதற்காக எனது நண்பனுக்கு மெசேஜ் அனுப்பினேன்', covered: 'Daily language usage / Past tense / M / Accuracy check' },
  { id: 'Pos_Fun_0004', input: 'enakku udarpayirchi seiya pidikkum', expected: 'எனக்கு உடற்பயிற்சி செய்ய பிடிக்கும்', covered: 'Daily usage / Simple sentence / M / Accuracy validation' },
  { id: 'Pos_Fun_0005', input: 'enakku athikaalaiyil elunthu udarpayirchi seiya pidikkum', expected: 'எனக்கு அதிகாலையில் எழுந்து உடற்பயிற்சி செய்ய பிடிக்கும்', covered: 'Daily usage / Simple sentence / M / Accuracy validation' },
  { id: 'Pos_Fun_0006', input: 'udarpayirchi seiyatha naadkalil naan etho oru mukkiyamana visayathai ilanthathu pola unarven', expected: 'உடற்பயிற்சி செய்யாத நாட்களில் நான் எதோ ஒரு முக்கியமான விஷத்தை இழந்தது போல உணர்வேன்', covered: 'Daily usage / Complex sentence / M / Accuracy validation' },
  { id: 'Pos_Fun_0007', input: 'aarokkiyamana unavukalukkum kadai unavukalukkum idaiyil oru periya poradame nadakkirathu', expected: 'ஆரோக்கியமான உணவுகளுக்கும் கடை உணவுகளுக்கும் இடையில் ஒரு பெரிய போராட்டமே நடக்கிறது', covered: 'Daily usage / Compound sentence / M / Accuracy validation' },
  { id: 'Pos_Fun_0008', input: 'enakku vayalin vaasikka pidikkum', expected: 'எனக்கு வயலின் வாசிக்க பிடிக்கும்', covered: 'Daily usage / Simple sentence / M / Accuracy validation' },
  { id: 'Pos_Fun_0009', input: 'naan kanitha paadam padippathil miguntha aarvam kaddinen', expected: 'நான் கணித பாடம் படிப்பதில் மிகுந்த ஆர்வம் காட்டினேன்', covered: 'Daily usage / Past tense / M / Accuracy validation' },
  { id: 'Pos_Fun_0010', input: 'kanitha puthirkalai viduvippathu enakku oru savaalagavum irunthathu', expected: 'கணித புதிர்களை விடுவிப்பது எனக்கு ஒரு சவாலாகவும் இருந்தது', covered: 'Daily usage / Compound sentence / M / Accuracy validation' },
  { id: 'Pos_Fun_0011', input: 'enathu paadasalai paruvathil nadantha visayangalil enakku nyaabagam iruppathu santhosamana visayanagle', expected: 'எனது பாடசாலை பருவத்தில் நடந்த விஷயங்களில் எனக்கு ஞாபகம் இருப்பது சந்தோஷமான விஷயங்களே', covered: 'Daily usage / Past tense / M / Accuracy validation' },
  { id: 'Pos_Fun_0012', input: 'naan enathu saatharanatharaththirku pin uyarthara kanitha pirivirku sella virumpinen', expected: 'நான் எனது சாதாரணதரத்திற்கு பின் உயர்தர கணித பிரிவிற்கு செல்ல விரும்பினேன்', covered: 'Daily usage / Past tense / M / Accuracy validation' },

  //Robustness Validation
  { id: 'Pos_Fun_0013', input: 'NAAN enathu NANPARKALUDAN oor suthuvathai valakkamaga kondullen', expected: 'நான் எனது நண்பர்களுடன் ஊர் சுத்துவதை வழக்கமாக கொண்டுள்ளேன்', covered: 'Selected Caps / Present tense / M / Robustness validation' },
  { id: 'Pos_Fun_0014', input: 'kaasu irukkiratho illayo... nanparkal irunthaal ulagil entha idathirkkum sella naan thayaar', expected: 'காசு இருக்கிறதோ இல்லையோ... நண்பர்கள் இருந்தால் உலகில் எந்த இடத்திற்கும் செல்ல நான் தயார்', covered: 'Ellipsis Usage / Complex sentence / M / Robustness validation' },
  { id: 'Pos_Fun_0015', input: 'NANPARKALUDAN SERNTHU KADAIKALIL SAPPIDUM unavukalukku thani rusi undu', expected: 'நண்பர்களுடன் சேர்ந்து கடைகளில் சாப்பிடும் உணவுகளுக்கு தனி ருசி உண்டு', covered: 'Upper Case Variation / Simple sentence / M / Robustness validation' },
  { id: 'Pos_Fun_0016', input: 'nanparkaludan oor sutruvathu (PALA VAALNAL) anupavangalai uruvakkum', expected: 'நண்பர்களுடன் ஊர் சுற்றுவது (பல வாழ்நாள்) அனுபவங்களை உருவாக்கும்', covered: 'Brackets & Caps / Complex sentence / M / Robustness validation' },
  { id: 'Pos_Fun_0017', input: 'padippil enathu "KAVANAYEENAM" kaaranamaga enathu pettoridam naan athigamaga pechu vaanguven', expected: 'படிப்பில் எனது "கவனயீனம்" காரணமாக எனது பெற்றோரிடம் நான் அதிகமாக பேச்சு வாங்குவேன்', covered: 'Quotes & Caps / Future tense / M / Robustness validation' },
  { id: 'Pos_Fun_0018', input: 'pettorin KANDIPPU aarampathil kastamaga irunthaalum athu enathu ethirkaala valvirkku mighavum avasiyamanathu', expected: 'பெற்றோரின் கண்டிப்பு ஆரம்பத்தில் கஷ்டமாக இருந்தாலும் அது எனது எதிர்கால வாழ்விற்கு மிகவும் அவசியமானது', covered: 'Emphasis Caps / Complex sentence / M / Robustness validation' },
  { id: 'Pos_Fun_0019', input: 'KAVANACHCHITHARALKALAI kuraiththu padippil athiga kavanam selutha veandum', expected: 'கவனச்சிதறல்களை குறைத்து படிப்பில் அதிக கவனம் செலுத்த வேண்டும்', covered: 'Sentence Case / Imperative / M / Robustness validation' },
  { id: 'Pos_Fun_0020', input: 'NAAN vellikkilamai SINIMA paarkka selvathai valakkamaga kondullen', expected: 'நான் வெள்ளிக்கிழமை சினிமா பார்க்க செல்வதை வழக்கமாக கொண்டுள்ளேன்', covered: 'Mixed Case / Complex sentence / M / Robustness validation' },
  { id: 'Pos_Fun_0021', input: 'sila neram koottama irukkira pidikkum... sila neram THANIA oru orama irukkira nallaa irukkum', expected: 'சில நேரம் கூட்டமா இருக்கிற பிடிக்கும்... சில நேரம் தனியா ஒரு ஓரமா இருக்கிற நல்லா இருக்கும்', covered: 'Caps & Ellipsis / Simple sentence / M / Robustness validation' },
  { id: 'Pos_Fun_0022', input: 'muraiyana NEECHAL PAYIRCHIKALAI katrukolvathu avasara kaalangalil namathu uyirai kappatra uthavi seiyum', expected: 'முறையான நீச்சல் பயிற்சிகளை கற்றுக்கொள்வது அவசர காலங்களில் நமது உயிரை காப்பாற்ற உதவி செய்யும்', covered: 'All Caps Emphasis / Simple sentence / M / Robustness validation' },
  { id: 'Pos_Fun_0023', input: '    neernilaikalil neenthuvathu udal suttai kuraithu puththunarchiyudan irukka valivagai seiyum    ', expected: 'நீர்நிலைகளில் நீந்துவது உடல் சூட்டை குறைத்து புத்துணர்ச்சியுடன் இருக்க வழிவகை செய்யும்', covered: 'Leading & Trailing Spaces / Simple sentence / M / Robustness validation' },
  { 
    id: 'Pos_Fun_0024', 
    input: 'MATRAVARKAL enna ninaikkiraarkal enpathai vida EMAKKU ethu santhosathai tharukirathu enpathu thaan migavum mukkiyamanathu. pala nerangalil naam aduththavarkalukkaaga vaala ninaikkirom, aaanal unmaiyil namathu manasaith thirupthippaduththuvathu thaan nalla aarokkiyamana vaalkkaikku valivagukkum. athanaalthaan naan enathu manathirku pidiththa kaariyangalaichch seivathil miguntha aarvam kaaddi varugiren.', 
    expected: 'மற்றவர்கள் என்ன நினைக்கிறார்கள் என்பதை விட எமக்கு எது சந்தோசத்தை தருகிறது என்பது தான் மிகவும் முக்கியமானது. பல நேரங்களில் நாம் அடுத்தவர்களுக்காக வாழ நினைக்கிறோம், ஆனால் உண்மையில் நமது மனசைத் திருப்திப்படுத்துவது தான் நல்ல ஆரோக்கியமான வாழ்க்கைக்கு வழிவகுக்கும். அதனால்தான் நான் எனது மனதிற்கு பிடித்த காரியங்களைச் செய்வதில் மிகுந்த ஆர்வம் காட்டி வருகிறேன்.', 
    covered: 'Emphasis Caps / Mixed Casing / Large Content (L) / Robustness validation' 
  },

  // NEGATIVE FUNCTIONAL TEST CASES
  { id: 'Neg_Fun_0001', input: 'enakkuudarpayirchiseiyapidikkum', expected: 'எனக்கு உடற்பயிற்சி செய்ய பிடிக்கும்', covered: 'Joined words (No spaces) / Health topic / M / Robustness failure' },
  { id: 'Neg_Fun_0002', input: 'n-a-a-n n-a-n-p-a-k-a-l-u-d-a-n s-e-r-n-t-h-u', expected: 'நான் நண்பர்களுடன் சேர்ந்து', covered: 'Character segmentation (Hyphens) / Friendship / M / Robustness failure' },
  { id: 'Neg_Fun_0003', input: 'padippil concentration is very important for success', expected: 'படிப்பில் கவனம் வெற்றிக்கு மிக முக்கியம்', covered: 'Mixed English logic / Education topic / M / Logic failure' },
  { id: 'Neg_Fun_0004', input: 'neernilaikalil_neenthuvathu_udal_suttai_kuraikkum', expected: 'நீர்நிலைகளில் நீந்துவது உடல் சூட்டை குறைக்கும்', covered: 'Underscore formatting / Swimming topic / M / Formatting failure' },
  { id: 'Neg_Fun_0005', input: 'naan enathu nan#panukku me$$age pannen', expected: 'நான் எனது நண்பனுக்கு மெசேஜ் பண்ணினேன்', covered: 'Special characters within words / Friendship / M / Robustness failure' },
  { id: 'Neg_Fun_0006', input: 'v r going 2 watch cinema on fri nite', expected: 'நாங்கள் வெள்ளிக்கிழமை இரவு சினிமா பார்க்க போகிறோம்', covered: 'Alphanumeric Shorthand (2/v r) / Weekend / M / Weakness validation' },
  { id: 'Neg_Fun_0007', input: 'enathu100percentnyaabagam', expected: 'எனது 100% ஞாபகம்', covered: 'Alphanumeric joined words / Memory / S / Robustness failure' },
  { id: 'Neg_Fun_0008', input: 'udarpayirchi 30mins panna pothum', expected: 'உடற்பயிற்சி 30 நிமிடங்கள் பண்ண போதும்', covered: 'Shortened units (mins) / Health topic / S / Weakness validation' },
  { id: 'Neg_Fun_0009', input: 'ammaaaaaaaaa saapaadu vryyyyyyyyy tasty', expected: 'அம்மா சாப்பாடு மிக ருசி', covered: 'Letter repetition stress / Food / M / Robustness failure' },
  { id: 'Neg_Fun_0010', input: 'qwerty asdfg logic illatha varthaikal', expected: 'qwerty asdfg லாஜிக் இல்லாத வார்த்தைகள்', covered: 'Gibberish Thanglish input / General / M / Logic failure' },
];

test.describe('Thanglish Transliteration Suite', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://tamil.changathi.com/', { 
      timeout: 60000, 
      waitUntil: 'networkidle' 
    });
  });

  for (const scenario of testScenarios) {
    test(`${scenario.id}: ${scenario.covered}`, async ({ page }) => {
      const textarea = page.locator('#transliterateTextarea');
      
      await textarea.click();
      await textarea.pressSequentially(scenario.input, { delay: 10 });
      await textarea.press('Space');
      
      await page.waitForTimeout(1000);

      const actualValue = await textarea.inputValue();
      console.log(`${scenario.id} | Result: ${actualValue}`);
      
      expect(actualValue.trim()).toBe(scenario.expected.trim());
    });
  }
});