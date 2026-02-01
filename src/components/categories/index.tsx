import { FlatList } from "react-native";

// A FlatList é o componente que utilizamos para renderizar listas no react native
// A propriedade data no flateList é onde agente coloca os dados que queremos renderizar
// A propriedade keyExtractor é muito importante porque ele é o identificador único
// A propriedade renderItem é utilizado para renderizar os itens da lista

// A propriedade contentContainerStyle serve para estilização interna no flatList, 
// ou seja se quizermos dar um gap nos elemetos que estão dentro do flatList Agente usa o contentContainerStyle
// Para remover a barra de rolagem agente usa a propriedade showHorizontalScrollIndicator={false}

import styles from "./styles"
import { categories } from "@/utils/categories";
import { Category } from "@/components/category/index";

type Props = {
    selected: string,
    onChange: (category: string) => void
}

export function Categories({ selected, onChange }: Props) {
    return (
        <FlatList 
            data={categories}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <Category 
                    name={item.name} 
                    icon={item.icon} 
                    isSelected={item.name === selected}
                    onPress={() => onChange(item.name)}
                />
            )}
            horizontal
            style={styles.container}
            contentContainerStyle={styles.content}
            showsHorizontalScrollIndicator={false}
        />
    )
}