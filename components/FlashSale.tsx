import { ProductType } from '@/@types/type'
import { Colors } from '@/constants/Colors'
import { Ionicons } from '@expo/vector-icons'
import React, { useEffect, useState } from 'react'
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import ProductItem from './ProductItem'

type Props = {
  products: ProductType[]
}

const FlashSale = ({ products }: Props) => {
  const saleEndDate = new Date()
  // if you want to set a specific date  note: first mont 0 = janvier
  // saleEndDate.setFullYear(2025, 10, 2)
  saleEndDate.setDate(saleEndDate.getDate() + 2) // set end date in 2 days
  saleEndDate.setHours(23, 59, 59) // set hours

  const [timeUnits, setTimeUnits] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeUnits = (timeDifference: number) => {
      const seconds = Math.floor(timeDifference / 1000)
      setTimeUnits({
        days: Math.floor((seconds % (365 * 24 * 60 * 60)) / (24 * 60 * 60)),
        hours: Math.floor((seconds % (24 * 60 * 60)) / (60 * 60)),
        minutes: Math.floor((seconds % (60 * 60)) / 60),
        seconds: seconds % 60,
      })
    }

    const updateCountDown = () => {
      const courrentDate = new Date().getTime()
      const expireTime = saleEndDate.getTime()
      const timeDifference = expireTime - courrentDate

      if (timeDifference <= 0) {
        // CountDown finished
        calculateTimeUnits(0)
      } else {
        calculateTimeUnits(timeDifference)
      }
    }

    updateCountDown()
    const interval = setInterval(updateCountDown, 1000)
    return () => clearInterval(interval)
  }, [])

  const formatTime = (time: number) => time.toString().padStart(2, '0')

  return (
    <View style={styles.container}>
      <View style={styles.titleWrapper}>
        <View style={styles.timerWrapper}>
          <Text style={styles.title}>Flash Sale</Text>
          <View style={styles.timer}>
            <Ionicons name="time-outline" size={16} color={Colors.black} />
            <Text style={styles.timerText}>{`${formatTime(timeUnits.days)}:${formatTime(
              timeUnits.hours
            )}:${formatTime(timeUnits.minutes)}:${formatTime(timeUnits.seconds)}`}</Text>
          </View>
        </View>
        <TouchableOpacity>
          <Text style={styles.titleBtn}>See All</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={products}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ marginLeft: 20, paddingRight: 20 }}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <View style={{ marginRight: 20 }}>
            <ProductItem item={item} index={index} productType="sale" />
          </View>
        )}
      />
    </View>
  )
}

export default FlashSale

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  titleWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    marginHorizontal: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.6,
    color: Colors.black,
  },

  titleBtn: {
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.6,
    color: Colors.black,
  },
  timerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  timer: {
    flexDirection: 'row',
    gap: 5,
    backgroundColor: Colors.highlight,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 12,
  },
  timerText: {
    color: Colors.black,
    fontWeight: 500,
  },
})
