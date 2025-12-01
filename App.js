import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import styles from './assets/styles/AppStyle'
import Header from './components/Header'
import Info from './data/headerinfo'
import data from './data/carddata'
import Card from './components/Card'

const App = () => {
  return (
    <ScrollView style={styles.container}>
      <Header 
      title={Info.title}
      subtitle={Info.subtitle}
      createBy={Info.createBy}
      />
      <View style={styles.content}>
        {data.map((d) => (
          <Card 
          key={d.id}
          id={d.id}
          name={d.name}
          discription={d.discription}
          />
        ))}
      </View>
    </ScrollView>
  )
}

export default App