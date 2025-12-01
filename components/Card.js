import { View, Text } from "react-native";
import React from "react";
import styles from "../assets/styles/CardStyle";

const Card = (props) => {
  return (
    <View style={styles.card}>
        <Text style={styles.id}># {props.id}</Text>
        <Text style={styles.name}>Menu: {props.name}</Text>
        <Text style={styles.discription}>{props.discription}</Text>
    </View>
  );
};

export default Card;