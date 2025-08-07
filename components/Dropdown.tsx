import { View,TouchableOpacity,Text } from 'react-native';
import React, { useState } from 'react';
import { Globe } from 'lucide-react-native';
import { poppinregular } from '../Constants/Constant';

const Dropdown = () => {
  const [visible,setvisible] = useState(false);
  return (
    <View>
            <TouchableOpacity style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}} onPress={()=>setvisible(!visible)}>
                    <Globe size={20} />
                    <Text style={{fontSize:18,fontFamily:poppinregular}}>Langage</Text>
                    <Text  style={{fontSize:14,fontFamily:poppinregular}}>English</Text>
            </TouchableOpacity>
            {/* {visible === true && <View style={{}} > 
                <View>
                    <Text>English</Text>
                </View>
                <TouchableOpacity>
                    <Text>Francais</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Text>Arabe</Text>
                </TouchableOpacity>
            </View>} */}
    </View>
  );
};

export default Dropdown;
