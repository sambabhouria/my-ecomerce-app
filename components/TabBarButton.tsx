import { Colors } from '@/constants/Colors'
import { icon } from '@/constants/Icons'
import { LabelPosition } from '@react-navigation/bottom-tabs/lib/typescript/commonjs/src/types'
import { PlatformPressable } from '@react-navigation/elements'
import React, { ReactNode } from 'react'
import { GestureResponderEvent, StyleSheet, Text, View } from 'react-native'

type Props = {
  onPress: (event: GestureResponderEvent) => void
  onLongPress: (event: GestureResponderEvent) => void
  isFocused: boolean
  label:
    | string
    | ((props: {
        focused: boolean
        color: string
        position: LabelPosition
        children: string
      }) => ReactNode)
  routeName: string
}
type routeNameType = 'index' | 'cart' | 'notifications' | 'explore' | 'profile'

const TabBarButton = (props: Props) => {
  const { onPress, onLongPress, isFocused, label } = props
  const routeName = props.routeName as routeNameType
  return (
    <PlatformPressable onPress={onPress} onLongPress={onLongPress} style={styles.tabbarButton}>
      {/* {Card Badge go out here} */}
      {routeName === 'cart' && (
        <View style={styles.badgeWrapper}>
          <Text style={styles.badgeText}>3</Text>
        </View>
      )}

      {icon[routeName]({
        color: isFocused ? Colors.primary : Colors.black,
      })}
      <Text style={{ color: isFocused ? '#673ab7' : '#222' }}>{label as string}</Text>
    </PlatformPressable>
  )
}

export default TabBarButton

const styles = StyleSheet.create({
  tabbarButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },
  badgeWrapper: {
    position: 'absolute',
    backgroundColor: Colors.highlight,
    top: -5,
    right: 15,
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 10,
    zIndex: 10,
  },
  badgeText: {
    color: Colors.black,
    fontSize: 12,
  },
})
