import { View, Dimensions } from 'react-native';
import Svg,{Defs,Stop,LinearGradient,Path} from 'react-native-svg';
import { primarycolor } from '../Constants/Constant';
const {height,width} = Dimensions.get('screen');
const WaveHeader = () => {
    return (
        <View style={{position: 'absolute',top:-height*0.01}}>
                <Svg  width={width} height={height * 0.5} viewBox="0 100 850 590">
                    <Defs>
                        <LinearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                            <Stop offset="0%" stopColor="#EF7C06" stopOpacity="1" />
                            <Stop offset="100%" stopColor={primarycolor} stopOpacity="1" />
                        </LinearGradient>
                        </Defs>
                    <Path fill="url(#gradient)" d="M 0,600 L 0,300 C 139.39285714285714,347.0178571428571 278.7857142857143,394.0357142857143 395,359 C 511.2142857142857,323.9642857142857 604.25,206.875 699,173 C 793.75,139.125 890.2142857142858,188.46428571428572 1014,186 C 1137.7857142857142,183.53571428571428 1288.892857142857,129.26785714285714 1440,75 L 1440,600 L 0,600 Z" stroke="none" fillOpacity="1" transform="rotate(-180 720 300)"></Path>
                </Svg>
        </View>
    );
};
export default WaveHeader;
