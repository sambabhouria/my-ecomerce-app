import InputField from '@/components/InputField'
import SocialLoginButton from '@/components/SocialLoginButton'
import { Colors } from '@/constants/Colors'
import { Ionicons } from '@expo/vector-icons'
import { Link, router, Stack } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

type Props = {}

const SignUpScreen = (props: Props) => {
  return (
    <>
      <Stack.Screen
        options={{
          headerTitle: 'Sign Up',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="close" size={24} color={Colors.black} />
            </TouchableOpacity>
          ),
        }}
      />
      <View style={styles.container}>
        <Text style={styles.title}>Create an Account</Text>
        <InputField placeholder="Email Address" placeholderTextColor={Colors.gray} autoCapitalize="none" keyboardType="email-address" />
        <InputField placeholder="Password" placeholderTextColor={Colors.gray} secureTextEntry={true} />
        <InputField placeholder="Confirm Password" placeholderTextColor={Colors.gray} secureTextEntry={true} />
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnTxt}>Create an Account</Text>
        </TouchableOpacity>
        <View style={styles.accountWrapper}>
          <Text style={styles.loginText}>Already have an account ? </Text>
          <Link href="/signin" asChild>
            <TouchableOpacity>
              <Text style={styles.loginSpan}>SignIn</Text>
            </TouchableOpacity>
          </Link>
        </View>
        <View style={styles.divider} />
        <SocialLoginButton emailHref={'/signin'} />
      </View>
    </>
  )
}

export default SignUpScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: Colors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    letterSpacing: 1.2,
    color: Colors.black,
    marginBottom: 50,
  },
  inputField: {
    backgroundColor: Colors.white,
    paddingVertical: 12,
    paddingHorizontal: 18,
    alignSelf: 'stretch',
    borderRadius: 5,
    fontSize: 16,
    color: Colors.black,
    marginBottom: 20,
  },
  btn: {
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignSelf: 'stretch',
    alignItems: 'center',
    borderRadius: 5,
    paddingBottom: 20,
  },
  btnTxt: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  accountWrapper: {
    marginTop: 30,
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'center',
  },
  loginText: {
    marginBottom: 30,
    fontSize: 14,
    color: Colors.black,
    lineHeight: 24,
  },
  loginSpan: {
    color: Colors.primary,
    fontWeight: '600',
    lineHeight: 24,
  },
  divider: {
    color: Colors.gray,
    borderWidth: StyleSheet.hairlineWidth,
    width: '30%',
    marginBottom: 30,
  },
})
