import { View, Text ,Modal,TouchableOpacity, Dimensions} from 'react-native';
import React from 'react';
import { primarycolor,poppinregular } from '../Constants/Constant';
import LottieView from 'lottie-react-native';
type props={
    visiblesuccess:boolean,
    Setvisiblesuccess:React.Dispatch<React.SetStateAction<boolean>>,
}
const {width,height} = Dimensions.get('screen');
const SuccessCommande = ({visiblesuccess,Setvisiblesuccess}:props) => {
  return (
    <Modal  visible={visiblesuccess} transparent animationType="slide">
          <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.3)' }}>
              <View style={{height:height*0.5,backgroundColor:'#fff',width:width,borderTopRightRadius:40,borderTopLeftRadius:40,alignItems:'center',padding:10}}>
                <LottieView
                    source={require('../assets/lottie/Delivey.json')}
                    autoPlay
                    loop
                    style={{ width: 300,height:200}}
                />
                <Text style={{fontSize:24,fontFamily:poppinregular}}>C’est confirmé</Text>
                <Text style={{fontSize:16,fontFamily:poppinregular,textAlign:'center',marginBottom:20}}>Nous avons bien reçu votre commande. Livraison en chemin très bientôt !</Text>
                <TouchableOpacity style={{padding:5,backgroundColor:primarycolor,alignItems:'center',borderRadius:20,minHeight:35,width:'100%'}} onPress={()=>Setvisiblesuccess(false)}>
                        <Text style={{fontSize:16,fontFamily:poppinregular,color:'#fff'}}>Fermer</Text>
                </TouchableOpacity>
              </View>
          </View>
    </Modal>
  );
};

export default SuccessCommande;
