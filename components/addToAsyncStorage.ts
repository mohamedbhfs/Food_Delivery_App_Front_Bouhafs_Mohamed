import AsyncStorage from '@react-native-async-storage/async-storage';
type props={Id:number,Image:string,Name:string,NbCommandes:{IdType:number|null,Type:string|null,Nb:number,Price:string}[]}[];
export  const addToAsyncStorage = ({Id,Name,Type,IdType,Quantite,Price,Image}:{Id:number,Name:string,IdType:number|null,Type:string|null,Quantite:number,Price:string,Image:string})=>{
    AsyncStorage.getItem('commandes').then((com)=>{
        const addfood = {
                    Id:Id,
                    Image:Image,
                    Name:Name,
                    NbCommandes:[{
                        IdType:IdType,
                        Type:Type,
                        Nb:Quantite,
                        Price:Price,
                    }],
        };
        if(com === null) {
            var command = [
                addfood,
               ];
        }
        else {
            var command:props = JSON.parse(com);
            const SameFood = command.findIndex((food)=>food.Name === Name);
            if(SameFood === -1) {
                command.push(addfood); //ok
            }
            else {
                if(command[SameFood].NbCommandes[0].Type === null) {
                    command[SameFood].NbCommandes[0].Nb = command[SameFood].NbCommandes[0].Nb + Quantite; //ok
                }
                else {
                    const SameTypeFood = command[SameFood].NbCommandes.findIndex((typefood)=>typefood.Type === Type);
                    if(SameTypeFood === -1 && typeof (Type) === 'string') {
                        command[SameFood].NbCommandes.push({
                            IdType:IdType,
                            Type:Type,
                            Nb:Quantite,
                            Price:Price,
                        }); //ok
                    }
                    else {
                        command[SameFood].NbCommandes[SameTypeFood].Nb = command[SameFood].NbCommandes[SameTypeFood].Nb + Quantite; //ok
                    }
                }
            }        }
            console.log(command);
            AsyncStorage.setItem('commandes',JSON.stringify(command));

    });
};
