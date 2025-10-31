import { supabase } from "@/utils/Supabase";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";


export default function ChemicalsScreen(){

  const [chemicals, setChemicals] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{  
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try{
      const {data, error} = await supabase.from("chemicals").select("*")
      if(data){
        console.log(data); 
        
        setChemicals(data)
      }
    } catch (error){
      console.error("Error fetch data",error)
    }
      setLoading(false)
  }

  if (loading) return <ActivityIndicator size={24} style={{flex:1}} />
    



  return(
    <View>
      <FlatList
        data={chemicals}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => (
          <View>
            <Text>{item.description}</Text>
          </View>
        )}
      /> 
    </View>
  )

}