import { CategoryType } from '@/@types/type'
import { Colors } from '@/constants/Colors'
import { useHeaderHeight } from '@react-navigation/elements'
import axios from 'axios'
import { Stack } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { FlatList, Image, StyleSheet, Text, View } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'

type Props = {}

const ExploreScreen = (props: Props) => {
  const [isLoading, setIsLoading] = useState(true)
  const [categories, setCategories] = useState<CategoryType[]>([])
  const headerHight = useHeaderHeight()
  const getCategories = async () => {
    const URL = `http://localhost:8000/categories`
    const response = await axios.get(URL)
    setCategories(response.data)
    setIsLoading(false)
  }

  useEffect(() => {
    getCategories()
  }, [])

  return (
    <>
      <Stack.Screen options={{ headerShown: true, headerTransparent: true }} />
      <View style={[styles.container, { marginTop: headerHight }]}>
        <FlatList
          data={categories}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <Animated.View
              style={styles.itemWrappeer}
              entering={FadeInDown.delay(300 + index * 100).duration(500)}
            >
              <Text style={styles.itemTitle}>{item.name}</Text>
              <Image
                source={{ uri: item.image }}
                style={{ height: 100, width: 100, borderRadius: 10 }}
              />
            </Animated.View>
          )}
        />
      </View>
    </>
  )
}

export default ExploreScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  itemWrappeer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.extralightGray,
    padding: 10,
    borderRadius: 10,
    marginBottom: 20,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.black,
  },
})
