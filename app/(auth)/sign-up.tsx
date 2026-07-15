import {View, Text} from 'react-native'
import React from 'react'
import {Link} from "expo-router";

const SignUp = () => {
    return (
        <View>
            <Text>SignUp</Text>
            <Link href="/(auth)/sign-in">Create Account</Link>
        </View>
    )
}

export default SignUp   // sudah dibetulkan, sama persis dengan nama komponennya