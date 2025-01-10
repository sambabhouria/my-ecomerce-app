import { Colors } from '@/constants/Colors'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

type Props = {
  items: string[]
  paginationIndex: number
}

const Pagination = (props: Props) => {
  return (
    <View style={styles.container}>
      {props?.items?.map((item, index) => (
        <View
          key={index}
          style={[
            styles.paginationDots,
            { backgroundColor: props.paginationIndex === index ? Colors.primary : '#CCC' },
          ]}
        />
      ))}
      <View style={styles.paginationNumberContainer}>
        <View style={styles.paginationNumberBox}>
          <Text style={styles.paginationText}>
            {props?.paginationIndex + 1}/{props?.items?.length}
          </Text>
        </View>
      </View>
    </View>
  )
}

export default Pagination

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  paginationDots: {
    width: 30,
    height: 4,
    margin: 3,
    borderRadius: 5,
  },
  paginationNumberContainer: {
    position: 'absolute',
    alignItems: 'flex-end',
    width: '100%',
    paddingRight: 20,
  },
  paginationNumberBox: {
    backgroundColor: Colors.extralightGray,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  paginationText: {
    fontSize: 12,
    color: Colors.primary,
  },
})
