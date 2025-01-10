import { ProductType } from '@/@types/type'
import ImageSlider from '@/components/ImageSlider'
import { Colors } from '@/constants/Colors'
import { Ionicons } from '@expo/vector-icons'
import axios from 'axios'
import { router, Stack, useLocalSearchParams } from 'expo-router'
import React, { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { useHeaderHeight } from '@react-navigation/elements'
import Animated, { FadeInDown } from 'react-native-reanimated'

type Props = {}

const ProductDeatails = (props: Props) => {
  const [isLoading, setIsLoading] = useState(true)
  const [product, setProduct] = useState<ProductType>()
  const { id, productType } = useLocalSearchParams()

  const getProductDetails = async () => {
    const URL =
      productType === 'sale'
        ? `http://localhost:8000/saleProducts/${id}`
        : `http://localhost:8000/products/${id}`
    const response = await axios.get(URL)
    setProduct(response.data)
    setIsLoading(false)
  }

  useEffect(() => {
    getProductDetails()
  }, [])

  const headerHeight = useHeaderHeight()
  if (isLoading) {
    return <ActivityIndicator size={'large'} />
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Product Deatils',
          headerTransparent: true,
          headerLeft: () => (
            <TouchableOpacity onPressOut={() => router.back()}>
              <Ionicons name="arrow-back" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity onPressOut={() => router.back()}>
              <Ionicons name="cart-outline" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
        }}
      />
      <ScrollView style={{ marginTop: headerHeight, marginBottom: 90 }}>
        {product && (
          <Animated.View entering={FadeInDown.delay(300).duration(500)}>
            <ImageSlider imageList={product.images} />
          </Animated.View>
        )}
        {product && (
          <View style={styles.container}>
            <Animated.View
              style={styles.ratingWrapper}
              entering={FadeInDown.delay(500).duration(500)}
            >
              <View style={styles.ratingWrapper}>
                <Ionicons name="star" size={18} color={'#D4AF37'} />
                <Text style={styles.rating}>
                  4.7 <Text>(136)</Text>
                </Text>
              </View>
              <TouchableOpacity>
                <Ionicons name="heart-outline" size={20} color={Colors.black} />
              </TouchableOpacity>
            </Animated.View>
            <Animated.Text style={styles.title} entering={FadeInDown.delay(700).duration(500)}>
              {product.title}
            </Animated.Text>
            <Animated.View
              style={styles.priceWrapper}
              entering={FadeInDown.delay(900).duration(500)}
            >
              <Text style={styles.price}>${product.price}</Text>
              <View style={styles.priceDiscount}>
                <Text style={styles.priceDiscountText}>6% Off</Text>
              </View>
              <Text style={styles.oldPrice}> ${product.price + 2}</Text>
            </Animated.View>
            <Animated.Text
              style={styles.description}
              entering={FadeInDown.delay(1100).duration(500)}
            >
              {product.description}
            </Animated.Text>
            <Animated.View
              style={styles.productVariationWrapper}
              entering={FadeInDown.delay(1300).duration(500)}
            >
              <View style={styles.productVariationType}>
                <Text style={styles.productVariationTitle}>Color</Text>
                <View style={styles.productVariationValueWrapper}>
                  <View
                    style={{
                      borderColor: Colors.primary,
                      borderWidth: 1,
                      borderRadius: 100,
                      padding: 2,
                    }}
                  >
                    <View
                      style={[styles.productVariationColorValue, { backgroundColor: '#DAAF37' }]}
                    />
                  </View>
                  <View style={[styles.productVariationColorValue, { backgroundColor: '#333' }]} />
                  <View
                    style={[styles.productVariationColorValue, { backgroundColor: '#8bC34a' }]}
                  />
                  <View
                    style={[styles.productVariationColorValue, { backgroundColor: '#2165f3' }]}
                  />
                  <View
                    style={[styles.productVariationColorValue, { backgroundColor: '#f44357' }]}
                  />
                  <View
                    style={[styles.productVariationColorValue, { backgroundColor: '#5c27b0' }]}
                  />
                </View>
              </View>
              <View style={styles.productVariationType}>
                <Text style={styles.productVariationTitle}>Size</Text>
                <View style={styles.productVariationValueWrapper}>
                  <View style={styles.productVariationSizeValue}>
                    <Text
                      style={[
                        styles.productVariationSizeValueText,
                        { color: Colors.primary, fontWeight: 'bold' },
                      ]}
                    >
                      S
                    </Text>
                  </View>
                  <View style={styles.productVariationSizeValue}>
                    <Text style={styles.productVariationSizeValueText}>M</Text>
                  </View>
                  <View style={styles.productVariationSizeValue}>
                    <Text style={styles.productVariationSizeValueText}>L</Text>
                  </View>
                  <View style={styles.productVariationSizeValue}>
                    <Text style={styles.productVariationSizeValueText}>XL</Text>
                  </View>
                </View>
              </View>
            </Animated.View>
          </View>
        )}
      </ScrollView>
      {/* { entering={SlideInDown.delay(500).duration(500)}} */}
      <Animated.View style={styles.buttonWrapper} entering={FadeInDown.delay(500).duration(500)}>
        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: Colors.white, borderColor: Colors.primary, borderWidth: 1 },
          ]}
        >
          <Ionicons name="cart-outline" size={20} color={Colors.primary} />
          <Text style={[styles.buttonTxt, { color: Colors.primary }]}>Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonTxt}>Buy Now</Text>
        </TouchableOpacity>
      </Animated.View>
    </>
  )
}

export default ProductDeatails

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },
  ratingWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  rating: {
    marginLeft: 5,
    fontSize: 14,
    fontWeight: '400',
    color: Colors.gray,
  },
  title: {
    fontSize: 20,
    fontWeight: '400',
    color: Colors.black,
    letterSpacing: 0.6,
    lineHeight: 32,
  },
  priceWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 5,
  },
  price: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.black,
  },
  priceDiscount: {
    backgroundColor: Colors.extralightGray,
    padding: 5,
    borderRadius: 5,
  },
  priceDiscountText: {
    fontSize: 14,
    fontWeight: '400',
    color: Colors.primary,
  },
  oldPrice: {
    fontSize: 16,
    fontWeight: '400',
    textDecorationLine: 'line-through',
    color: Colors.gray,
  },
  description: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: '400',
    color: Colors.black,
    letterSpacing: 0.6,
    lineHeight: 24,
  },
  productVariationWrapper: {
    flexDirection: 'row',
    marginTop: 2,
    flexWrap: 'wrap',
  },
  productVariationType: {
    width: '50%',
    gap: 5,
    marginBottom: 10,
  },
  productVariationTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.black,
  },
  productVariationValueWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexWrap: 'wrap',
  },
  productVariationColorValue: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.extralightGray,
  },

  productVariationSizeValue: {
    width: 50,
    height: 30,
    borderRadius: 5,
    backgroundColor: Colors.extralightGray,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: Colors.lightGray,
    borderWidth: 1,
  },
  productVariationSizeValueText: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.black,
  },
  buttonWrapper: {
    position: 'absolute',
    height: 90,
    padding: 20,
    bottom: 0,
    width: '100%',
    backgroundColor: Colors.white,
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    flex: 1,
    backgroundColor: Colors.primary,
    height: 40,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    gap: 5,
    elevation: 5,
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonTxt: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.white,
  },
})
