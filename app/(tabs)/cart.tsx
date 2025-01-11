import { CartItemType } from '@/@types/type'
import { useHeaderHeight } from '@react-navigation/elements'
import axios from 'axios'
import { Stack } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { FlatList, Image, StyleSheet, Text, View } from 'react-native'

type Props = {}

const CartItem = ({ item }: { item: CartItemType }) => {
  return (
    <View style={styles.itemWrapper}>
      <Image source={{ uri: item.image }} style={{ width: 100, height: 100 }} />
      <View style={styles.itemInfoWrapper}>
        <Text>{item.title}</Text>
        <Text>${item.price}</Text>
      </View>
    </View>
  )
}

const CartScreen = (props: Props) => {
  const [isLoading, setIsLoading] = useState(true)
  const [cartItems, setCartItems] = useState<CartItemType[]>([])
  const headerHight = useHeaderHeight()
  const getCartData = async () => {
    const URL = `http://localhost:8000/cart`
    const response = await axios.get(URL)
    setCartItems(response.data)
    setIsLoading(false)
  }

  useEffect(() => {
    getCartData()
  }, [])

  return (
    <>
      <Stack.Screen options={{ headerShown: true, headerTransparent: true }} />
      <View style={[styles.container, { marginTop: headerHight }]}>
        <FlatList
          data={cartItems}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => <CartItem item={item} />}
        />
      </View>
    </>
  )
}

export default CartScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  itemWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginBottom: 10,
    borderWidth: StyleSheet.hairlineWidth,
  },
  itemInfoWrapper: {},
})
