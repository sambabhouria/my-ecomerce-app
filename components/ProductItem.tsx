import { ProductType } from '@/@types/type'
import { Colors } from '@/constants/Colors'
import { Ionicons } from '@expo/vector-icons'
import { Link } from 'expo-router'
import React from 'react'
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'

type Props = {
  item: ProductType
  index: number
  productType: 'sale' | 'regular'
}

const width = Dimensions.get('window').width - 40

const ProductItem = ({ item, index, productType }: Props) => {
  return (
    <Link
      href={{
        pathname: '/product-details/[id]',
        params: {
          id: item.id,
          productType,
        },
      }}
      asChild
    >
      <TouchableOpacity>
        <Animated.View
          style={styles.container}
          entering={FadeInDown.delay(300 + index * 100).duration(500)}
        >
          <Image source={{ uri: item.images[0] }} style={styles.productImg} />
          <TouchableOpacity style={styles.bookmarkBtn}>
            <Ionicons name="heart-outline" size={22} color={Colors.black} />
          </TouchableOpacity>
          <View style={styles.productInfo}>
            <Text style={styles.price}>${item.price}</Text>
            <View style={styles.productRating}>
              <Ionicons name="star" size={20} color={'#D4AF37'} />
              <Text style={styles.rating}>4.7</Text>
            </View>
          </View>
          <Text style={styles.title}>{item.title}</Text>
        </Animated.View>
      </TouchableOpacity>
    </Link>
  )
}

export default ProductItem

const styles = StyleSheet.create({
  container: {
    width: width / 2 - 10,
  },
  productImg: {
    width: '100%',
    height: 200,
    borderRadius: 15,
    marginBottom: 10,
  },
  bookmarkBtn: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: 'rgba(225,225,225, 0.6)',
    padding: 5,
    borderRadius: 30,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.black,
    letterSpacing: 1.1,
  },
  productInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
  },
  productRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  rating: {
    fontSize: 14,
    color: Colors.gray,
  },
})
