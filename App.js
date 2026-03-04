import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

export default function App() {
  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <View style={styles.iconCircle}>
          <FontAwesome name="envelope" size={20} color="#fff" />
        </View>

        <Text style={styles.title}>Messages & Chat</Text>

        <View style={styles.headerRow}>
          <Text style={styles.markRead}>Mark all read</Text>
          <Text style={styles.sort}>Sort by time ▼</Text>
        </View>

      </View>

      {/* LISTA */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >

        <View style={styles.card}>
          <View style={styles.avatar} />
          <View style={styles.textArea}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>John Doe</Text>
              <Text style={styles.time}>2:30 PM</Text>
            </View>
            <Text style={styles.message}>Hey! How are you?</Text>
          </View>
          <View style={styles.notificationDot} />
        </View>

        <View style={styles.card}>
          <View style={styles.avatar} />
          <View style={styles.textArea}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>Maria Silva</Text>
              <Text style={styles.time}>1:15 PM</Text>
            </View>
            <Text style={styles.message}>Let's meet tomorrow.</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.avatar} />
          <View style={styles.textArea}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>Carlos Lima</Text>
              <Text style={styles.time}>Yesterday</Text>
            </View>
            <Text style={styles.message}>Project is ready!</Text>
          </View>
        </View>

      </ScrollView>

      {/* BARRA INFERIOR */}
      <View style={styles.bottomBar}>

        <FontAwesome name="home" size={22} color="#999" />

        <FontAwesome name="comment" size={22} color="#22C55E" />

        <FontAwesome name="bell" size={22} color="#999" />

        <FontAwesome name="user" size={22} color="#999" />

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
    paddingTop: 60,
  },

  header: {
    alignItems: 'center',
    marginBottom: 20,
  },

  iconCircle: {
    backgroundColor: '#22C55E',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  headerRow: {
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  markRead: {
    color: '#22C55E',
    fontSize: 14,
    fontWeight: '500',
  },

  sort: {
    fontSize: 14,
    color: '#555',
  },

  card: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#D1D5DB',
    marginRight: 12,
  },

  textArea: {
    flex: 1,
  },

  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  name: {
    fontWeight: 'bold',
    fontSize: 15,
  },

  time: {
    fontSize: 12,
    color: '#888',
  },

  message: {
    marginTop: 5,
    color: '#666',
    fontSize: 14,
  },

  notificationDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#22C55E',
    marginLeft: 8,
  },

  bottomBar: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 70,
    backgroundColor: '#FFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB'
  },
}
);