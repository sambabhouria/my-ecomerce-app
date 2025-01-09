import { Colors } from '@/constants/Colors'
import { Ionicons } from '@expo/vector-icons'
import { Href, Link } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

import GoogleLogo from '@/assets/images/google-logo.svg'
import Animated, { FadeInDown } from 'react-native-reanimated'

type Props = {
  emailHref: Href
}

const SocialLoginButton = (props: Props) => {
  const { emailHref } = props
  return (
    <View style={styles.socialLoginWrapper}>
      <Animated.View entering={FadeInDown.delay(300).duration(500)}>
        <Link href={emailHref} asChild>
          <TouchableOpacity style={styles.button}>
            <Ionicons name="mail-outline" size={20} color={Colors.black} />
            <Text style={styles.buttonText}>Continue With Email</Text>
          </TouchableOpacity>
        </Link>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(700).duration(500)}>
        <TouchableOpacity style={styles.button}>
          {/* <Ionicons name="logo-google" size={20} color={Colors.black} /> */}
          <GoogleLogo height={20} width={20} />
          <Text style={styles.buttonText}>Continue With Goolge</Text>
        </TouchableOpacity>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(1100).duration(700)}>
        <TouchableOpacity style={styles.button}>
          <Ionicons name="logo-apple" size={20} color={Colors.black} />
          <Text style={styles.buttonText}>Continue With Apple</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  socialLoginWrapper: {
    alignSelf: 'stretch',
  },
  button: {
    flexDirection: 'row',
    padding: 10,
    borderColor: Colors.gray,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 25,
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.black,
  },
})

export default SocialLoginButton
