import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context'; // ⬅ add this


export default function HomeScreen() {
  const router = useRouter();


  
  const images = [
    { id: 1, uri: 'https://picsum.photos/id/1015/300/300', poem: 'சருவ லோகாதிபா, நமஸ்காரம்!\nசருவ சிருஷ்டிகனே, நமஸ்காரம்!\nSarva lokaadhipaa, namaskaaram!\nSarva sirushtigane, namaskaaram!\nதரை, கடல், உயிர், வான் சகலமும் படைத்த\nதயாபர பிதாவே, நமஸ்காரம்.\nTharai, kadal, uyir, vaan sakalamum padaitha\nDhayaapara pithaave, namaskaaram.\nதிரு அவதாரா, நமஸ்காரம்!\nஜெகத் திரட்சகனே, நமஸ்காரம்!\nThiru avathaaraa, namaskaaram!\nJagath thiratchagane, namaskaaram!\nதரணியின் மனுடர் உயிர் அடைந்தோங்கத்\nதருவினில் மாண்டோய் நமஸ்காரம்.\nDharaniyin manudar uyir adainthoangat\nDharuvinil maandoy namaskaaram.\nபரிசுத்த ஆவி, நமஸ்காரம்!\nபரம சற்குருவே, நமஸ்காரம்!\nParisutha aavi, namaskaaram!\nParama sarkuruvae, namaskaaram!\nஅரூபியாய் அடியார் அகத்தினில் வசிக்கும்\nஅரியசித்தே சதா நமஸ்காரம்.\nAroopiyaai adiyaar agathinil vasikkum\nAriyasittae sadhaa namaskaaram.\nமுத்தொழிலோனே, நமஸ்காரம்!\nமூன்றிலொன்றோனே நமஸ்காரம்!\nMutthozhiloane, namaskaaram!\nMoondrilonrone, namaskaaram!\nகர்த்தாதி கர்த்தா, கருணாசமுத்திரா,\nநித்ய திரியேகா, நமஸ்காரம்.\nKarthaadhi karthaa, karunaasamuthiraa,\nNithya thiriyeghaa, namaskaaram.'
 },
    { id: 2, uri: 'https://picsum.photos/id/1016/300/300', poem: 'ஆனந்த துதி ஒலி கேட்கும்\nAanandha thuthi oli kaetkum\nஆடல் பாடல் சத்தமும் தொனிக்கும்\nAadal paadal sathamum thonikkuum\n\nஆகாய விண்மீனாய் அவர் ஜனம் பெருகும்\nAagaaya vinmeenai avar janam perugum\nஆண்டவர் வாக்கு பலிக்கும் – ஆ… ஆ…\nAandavar vaakku palikkum – aa… aa…\n\n1. மகிமைப்படுத்து வேனென்றாரே\nMagimaipaduthu vaenenraare\nமகிபனின் பாசம் பெரிதே\nMagipanin paasam peridhe\n\nமங்காத புகழுடன் வாழ்வோம்\nMangatha pugazhudan vaazhvom\nமாட்சி பெற்றுயர்ந்திடுவோமே\nMaatchi petruyarnthiduvoame\n\nகுறுகிட மாட்டோம் குன்றிட மாட்டோம்\nKurugida maattoam kunridda maattoam\nகரையில்லா தேவனின் வாக்கு – ஆ… ஆ…\nKaraiyillaa thevanin vaakku – aa… aa…\n\n2. ஆதி நிலை எகுவோமே\nAadhi nilai ekuvoame\nஆசீர் திரும்பப் பெறுவோம்\nAasir thirumbap peruvoam\n\nபாழான மண்மேடுகள் யாவும்\nPaazhaana manmedugal yaavum\nபாராளும் வேந்தன் மனையாகும்\nPaaraalum vendhan manayaagum\n\nசிறை வாழ்வு மறையும் சீர் வாழ்வு மலரும்\nSirai vaazhvu maraiyum seer vaazhvu malarum\nசீயோனின் மகிமை திரும்பும் – ஆ… ஆ…\nSeeiyonin magimai thirumbum – aa… aa…\n\n3. விடுதலை முழங்கிடுவோமே\nViduthalai muzhangiduvoame\nவிக்கினம் யாவும் அகலும்\nVikkinam yaavum akalum\n\nஇடுக்கண்கள் சூழ்ந்திடும் வேளை\nIdukkanngal soozhnthidum velai\nஇரட்சகன் மீட்பருள்வாரே\nIratchagan meetparulvaare\n\nநுகங்கள் முறிந்திடும் கட்டுகள் அறுந்திடும்\nNugangal murindidum kattugal arundidum\nவிடுதலை பெருவிழா காண்போம் – ஆ… ஆ…\nViduthalai peruvizhaa kaanboam – aa… aa…\n\n4. யாக்கோபு நடுங்கிடுவானோ\nYaakkobu nadungiduvaano\nயாக்கோபின் தேவன் துணையே\nYaakkobin thevan thunaie\n\nஅமரிக்கை வாழ்வை அழைப்போம்\nAmarikkai vaazhvai azaippoam\nஆண்டவர் மார்பில் சுகிப்போம்\nAandavar maarbil sugippoam\n\nபதறாத வாழ்வும் சிதறாத மனமும்\nPatharaadha vaazhvuum sitharaadha manamum\nபரிசாக தேவனருள்வார் – ஆ… ஆ…\nParisaga thevanarulvaar – aa… aa…'
 },
    { id: 3, uri: 'https://picsum.photos/id/1018/300/300', poem: 'Maravaamal Ninaitheeraiya\nமறவாமல் நினைத்தீரையா\nமனதார நன்றி சொல்வேன் - 2\nஇரவும் பகலும் எனை நினைத்து\nஇதுவரை நடத்தினீரே\n\nநன்றி நன்றி ஐயா ஆ ஆ...\nகோடி கோடி நன்றி ஐயா\n\n1. எபிநேசர் நீர்தானையா\nஇதுவரை உதவினீரே - 2\nஎல்ரோயீ எல்ரோயீ என்னையும் கண்டீரே\nஎப்படி நான் நன்றி சொல்வேன் - 2\n\n2. பெலவீன நேரங்களில் பெலன் தந்தீரையா - 2\nசுகமானேன் சுகமானேன்\nதழும்புகளால் சுகமானேன்\nஎன் குடும்ப மருத்துவர் நீரே - 2\n\n3. தடைகளை உடைத்தீரையா\nதள்ளாடவிடவில்லையே - 2\nசோர்ந்து போன நேரமெல்லாம்\nதூக்கி என்னை சுமந்து\nவாக்கு தந்து தேற்றினீரே - 2'
 },
    { id: 4, uri: 'https://picsum.photos/id/1020/300/300', poem: 'Ennai marava yesu natha\nஎன்னை மறவா இயேசு நாதா\nஉந்தன் தயவால் என்னை நடத்தும்\n\n1. வல்ல ஜீவ வாக்குத்தத்தங்கள்\nவரைந்தெனக்காய் ஈந்ததாலே ஸ்தோத்திரம்\nஆபத்திலே அரும் துணையே\nபாதைக்கு நல்ல தீபமிதே\n\n2. பயப்படாதே வலக்கரத்தாலே\nபாதுகாப்பேன் என்றதாலே ஸ்தோத்திரம்\nபாசம் என்மேல் நீர் வைத்ததினால்\nபறிக்க இயலாதெவருமென்னை\n\n3. தாய் தன் சேயை மறந்து விட்டாலும்\nமறவேன் உன்னை என்றதாலே ஸ்தோத்திரம்\nவரைந்தீரன்றோ உம் உள்ளங்கையில்\nஉன்னதா எந்தன் புகலிடமே\n\n4. உன்னைத் தொடுவோன் என் கண்மணியைத்\nதொடுவதாக உரைத்ததாலே ஸ்தோத்திரம்\nஅக்கினியின் மதிலாக\nஅன்பரே என்னைக் காத்திடுமே\n\n5. என்னை முற்றும் ஒப்புவித்தேன்\nஏற்று என்றும் நடத்துவீரே ஸ்தோத்திரம்\nஎப்படியும் உம் வருகையிலே\nஏழை என்னைச் சேர்த்திடும்\n\n6. திக்கற்றோராய் கைவிடேனே\nகலங்கிடீரே என்றதாலே ஸ்தோத்திரம்\nநீர் அறியா யாதும் நேரிடா\nஎன் தலைமுடியும் எண்ணினீரே\n\n7. உன்னை தொடுவோன் என் கண்மணியை\nதொடுவதாக உரைத்ததாலே ஸ்தோத்திரம்\nஅக்கினியின் மதிலாக\nஅன்பரே என்னைக் காத்திடுமே'
 },
  ];

  return (
    <View style={styles.container}>
      {images.map((item) => (
        <TouchableOpacity
          key={item.id}
          // onPress={() => router.push({ pathname: '/poem', params: { text: item.poem } })}
onPress={() =>
  router.push({
    pathname: '/poem',
    params: { text: item.poem, image: item.uri }, // ⬅ passing image too
  })
}





        >
          <Image
            source={{ uri: item.uri }}
            style={styles.image}
            resizeMode="cover"
          />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#77afe3ff',
    paddingVertical: 20,
      paddingTop: 40, // ⬅ added

  },
  image: {
    width: 150,
    height: 150,
    margin: 10,
    borderRadius: 10,
    backgroundColor: '#ccc', // placeholder while loading
  },
});
