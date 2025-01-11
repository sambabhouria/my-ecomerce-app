import { NotificationType } from '@/@types/type'
import { Colors } from '@/constants/Colors'
import { Ionicons } from '@expo/vector-icons'
import { useHeaderHeight } from '@react-navigation/elements'
import axios from 'axios'
import { Stack } from 'expo-router'

import React, { useEffect, useState } from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'

type Props = {}

const NotificationsScreen = (props: Props) => {
  const [isLoading, setIsLoading] = useState(true)
  const [notifications, setNotifications] = useState<NotificationType[]>([])
  const headerHight = useHeaderHeight()

  const getNotifications = async () => {
    const URL = `http://localhost:8000/notifications`
    const response = await axios.get(URL)
    setNotifications(response.data)
    setIsLoading(false)
  }

  useEffect(() => {
    getNotifications()
  }, [])

  return (
    <>
      <Stack.Screen options={{ headerShown: true, headerTransparent: true }} />
      <View style={[styles.container, { marginTop: headerHight }]}>
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <Animated.View
              style={styles.notificationsWrapper}
              entering={FadeInDown.delay(300 + index * 100).duration(500)}
            >
              <View style={styles.notificationIcon}>
                <Ionicons name="notifications-outline" size={20} color={Colors.black} />
              </View>
              <View style={styles.notificationInfo}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Text style={styles.notificationTitle}>{item.title}</Text>
                  <Text style={styles.notificationMessage}>{item.timestamp}</Text>
                </View>
                <Text style={styles.notificationMessage}>{item.message}</Text>
              </View>
            </Animated.View>
          )}
        />
      </View>
    </>
  )
}

export default NotificationsScreen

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

  notificationsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginBottom: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.lightGray,
    backgroundColor: Colors.extralightGray,
    borderRadius: 5,
  },

  notificationIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignContent: 'center',
  },

  notificationInfo: {
    flex: 1,
  },

  notificationTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.black,
  },

  notificationMessage: {
    fontSize: 14,
    color: Colors.gray,
    marginTop: 5,
    lineHeight: 20,
  },
})
