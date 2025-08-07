import { View, Text ,Modal,Image,TextInput,TouchableOpacity,ActivityIndicator, Dimensions} from 'react-native';
import React from 'react';
import { X } from 'lucide-react-native';
import { poppinregular,poppinsemibold ,backgroundcolor} from '../Constants/Constant';
import { useState } from 'react';
import { primarycolor } from '../Constants/Constant';
import { CheckCodePromo } from '../functions/CheckCodePromo';
const {width,height} = Dimensions.get('screen');
type props={
    setShowErrorDialog:React.Dispatch<React.SetStateAction<boolean>>,
    visible:boolean,
    setvisible:React.Dispatch<React.SetStateAction<boolean>>,
    setRemise:React.Dispatch<React.SetStateAction<string>>
}
const CodePromo = ({setShowErrorDialog,visible,setvisible,setRemise}:props) => {
    const [textcodepromo,settextcodepromo] = useState('');
    const [loading,setloading] = useState(false);
    const [showerrors,setshowerrors] = useState(false);
  return (
   <Modal  visible={visible} transparent animationType="slide">
          <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.3)' }}>
              <View style={{height:height*0.5,backgroundColor:'#fff',width:width,borderTopRightRadius:40,borderTopLeftRadius:40,alignItems:'center',padding:10}}>
                <Image source={require('../images/logo/logo.png')} style={{width:100,height:100,marginTop:20,marginBottom:20}}/>
                <View style={{width:width*0.6,borderWidth:1,borderStyle:'dashed',borderRadius:20,marginBottom:40}}>
                  <TextInput   style={{padding:10,fontSize:14,fontFamily:poppinregular,minHeight:40}} onChangeText={(text)=>settextcodepromo(text)} value={textcodepromo}/>
                  <View style={{position:'absolute',left:'50%',transform:[{translateX:'-50%'},{translateY:'-50%'}],backgroundColor:'#fff'}}>
                    <Text style={{fontSize:16,fontFamily:poppinsemibold}}>Code promo</Text>
                  </View>
                </View>
                { showerrors && <Text style={{color:'red',fontSize:16,fontFamily:poppinregular,transform:[{translateY:-30}]}}>Code invalide</Text>}
                <TouchableOpacity style={{width:width * 0.8,borderRadius:20,paddingVertical:10,justifyContent:'center',alignItems:'center',backgroundColor:primarycolor,minHeight:40}} disabled={loading} onPress={()=>{
                    if(textcodepromo !== '') {
                        CheckCodePromo({setshowerrors:setshowerrors,Key:textcodepromo,setShowErrorDialog:setShowErrorDialog,setloading:setloading,setRemise:setRemise,setvisible:setvisible});}
                    }
                }>
                    {
                      !loading ?
                    (<Text style={{fontSize:16,fontFamily:poppinregular,color:'#fff'}}>Applique</Text>) :
                    (<ActivityIndicator color={'#fff'}/>)
                  }
                </TouchableOpacity>
                <TouchableOpacity style={{backgroundColor:backgroundcolor,padding:10,borderRadius:30,position:'absolute',left:'95%',top:'5%',transform:[{translateX:'-50%'}]}} onPress={()=>setvisible(false)}>
                    <X size={20}/>
                </TouchableOpacity>
              </View>
          </View>
    </Modal>
  );
};

export default CodePromo;
