
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert
} from 'react-native';

const GOLD = '#D4AF37';
const BLACK = '#080808';
const CARD = '#171717';

export default function App() {
  const [page, setPage] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [balance, setBalance] = useState(100);
  const [history, setHistory] = useState([
    'Welcome bonus +100 points'
  ]);

  const addPoints = () => {
    setBalance(b => b + 50);
    setHistory(h => ['Demo bonus +50 points', ...h]);
    Alert.alert('Congratulations!', '50 demo points added.');
  };

  const redeem = () => {
    if (balance < 100) {
      Alert.alert('Not enough points', 'You need 100 points.');
      return;
    }
    setBalance(b => b - 100);
    setHistory(h => ['Demo reward redeemed -100 points', ...h]);
    Alert.alert('Success', 'Demo reward redeemed!');
  };

  const Button = ({ title, onPress }) => (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  const Card = ({ children }) => (
    <View style={styles.card}>{children}</View>
  );

  const Heading = ({ children }) => (
    <Text style={styles.heading}>{children}</Text>
  );

  if (page === 'login' || page === 'register') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.auth}>
          <Text style={styles.logo}>HOLLYLEE</Text>
          <Text style={styles.gold}>REWARDS</Text>
          <Text style={styles.subtitle}>
            Welcome to a world of rewards
          </Text>

          <Heading>
            {page === 'login' ? 'Member Login' : 'Create Account'}
          </Heading>

          {page === 'register' && (
            <TextInput
              style={styles.input}
              placeholder="Full name"
              placeholderTextColor="#999"
              value={name}
              onChangeText={setName}
            />
          )}

          <TextInput
            style={styles.input}
            placeholder="Email address"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#999"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <Button
            title={page === 'login' ? 'LOGIN' : 'REGISTER'}
            onPress={() => {
              if (!email.trim() || !password.trim()) {
                Alert.alert('Required', 'Enter email and password.');
                return;
              }
              if (page === 'register' && !name.trim()) {
                Alert.alert('Required', 'Enter your full name.');
                return;
              }
              setPage('home');
            }}
          />

          <TouchableOpacity
            onPress={() =>
              setPage(page === 'login' ? 'register' : 'login')
            }
          >
            <Text style={styles.link}>
              {page === 'login'
                ? 'New member? Create an account'
                : 'Already a member? Login'}
            </Text>
          </TouchableOpacity>

          <Text style={styles.demo}>
            DEMO VERSION • NOT REAL MONEY OR ACCOUNTS
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.logo}>HOLLYLEE</Text>
        <Text style={styles.gold}>REWARDS</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {page === 'home' && (
          <>
            <Heading>Welcome, {name || 'Member'}!</Heading>
            <Card>
              <Text style={styles.label}>YOUR POINTS BALANCE</Text>
              <Text style={styles.balance}>{balance}</Text>
              <Text style={styles.gold}>HOLLYLEE POINTS</Text>
            </Card>
            <Heading>Quick Actions</Heading>
            <Button title="EARN 50 DEMO POINTS" onPress={addPoints} />
            <Button title="VIEW MY WALLET" onPress={() => setPage('wallet')} />
            <Button title="REDEEM REWARDS" onPress={() => setPage('rewards')} />
            <Button title="VIEW PROMOTIONS" onPress={() => setPage('promotions')} />
            <Button title="WINNERS" onPress={() => setPage('winners')} />
          </>
        )}

        {page === 'wallet' && (
          <>
            <Heading>My Wallet</Heading>
            <Card>
              <Text style={styles.label}>AVAILABLE POINTS</Text>
              <Text style={styles.balance}>{balance}</Text>
            </Card>
            <Heading>Transaction History</Heading>
            {history.map((item, index) => (
              <Card key={index}>
                <Text style={styles.white}>{item}</Text>
              </Card>
            ))}
          </>
        )}

        {page === 'rewards' && (
          <>
            <Heading>Rewards Store</Heading>
            <Card>
              <Text style={styles.cardTitle}>Gift Reward</Text>
              <Text style={styles.white}>100 points</Text>
              <Button title="REDEEM NOW" onPress={redeem} />
            </Card>
            <Card>
              <Text style={styles.cardTitle}>Premium Reward</Text>
              <Text style={styles.white}>500 points</Text>
              <Text style={styles.muted}>Coming soon in this demo.</Text>
            </Card>
          </>
        )}

        {page === 'promotions' && (
          <>
            <Heading>Special Promotions</Heading>
            <Card>
              <Text style={styles.cardTitle}>Welcome Bonus</Text>
              <Text style={styles.white}>
                Get started with 100 demo points.
              </Text>
            </Card>
            <Card>
              <Text style={styles.cardTitle}>Member Bonus</Text>
              <Text style={styles.white}>
                Try the demo and earn 50 points.
              </Text>
              <Button title="CLAIM DEMO BONUS" onPress={addPoints} />
            </Card>
          </>
        )}

        {page === 'winners' && (
          <>
            <Heading>Our Winners</Heading>
            <Card>
              <Text style={styles.cardTitle}>HOLLYLEE REWARDS</Text>
              <Text style={styles.white}>
                Winner announcements will appear here.
              </Text>
            </Card>
          </>
        )}

        {page === 'account' && (
          <>
            <Heading>My Account</Heading>
            <Card>
              <Text style={styles.label}>MEMBER NAME</Text>
              <Text style={styles.white}>{name || 'Demo Member'}</Text>
              <Text style={styles.label}>EMAIL</Text>
              <Text style={styles.white}>{email}</Text>
            </Card>
            <Button
              title="LOG OUT"
              onPress={() => {
                setPage('login');
                setPassword('');
              }}
            />
          </>
        )}
      </ScrollView>

      <View style={styles.nav}>
        {[
          ['Home', 'home'],
          ['Wallet', 'wallet'],
          ['Rewards', 'rewards'],
          ['Account', 'account']
        ].map(([label, destination]) => (
          <TouchableOpacity
            key={destination}
            onPress={() => setPage(destination)}
            style={styles.navItem}
          >
            <Text style={styles.navText}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BLACK
  },
  auth: {
    flex: 1,
    justifyContent: 'center',
    padding: 25
  },
  top: {
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: GOLD
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: 3
  },
  gold: {
    color: GOLD,
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 4
  },
  subtitle: {
    color: '#AAAAAA',
    textAlign: 'center',
    marginVertical: 20
  },
  heading: {
    color: GOLD,
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 18
  },
  input: {
    backgroundColor: CARD,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: GOLD,
    borderRadius: 9,
    padding: 14,
    marginVertical: 8
  },
  button: {
    backgroundColor: GOLD,
    padding: 15,
    borderRadius: 9,
    marginVertical: 7,
    alignItems: 'center'
  },
  buttonText: {
    color: BLACK,
    fontWeight: 'bold',
    fontSize: 14
  },
  link: {
    color: GOLD,
    textAlign: 'center',
    marginTop: 20
  },
  demo: {
    color: '#888888',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 25
  },
  content: {
    padding: 18,
    paddingBottom: 30
  },
  card: {
    backgroundColor: CARD,
    borderColor: '#755E20',
    borderWidth: 1,
    borderRadius: 12,
    padding: 18,
    marginVertical: 9
  },
  label: {
    color: '#AAAAAA',
    fontSize: 12,
    letterSpacing: 2
  },
  balance: {
    color: GOLD,
    fontSize: 45,
    fontWeight: 'bold',
    marginVertical: 8
  },
  white: {
    color: '#FFFFFF',
    fontSize: 15,
    marginVertical: 5
  },
  cardTitle: {
    color: GOLD,
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 8
  },
  muted: {
    color: '#999999',
    marginTop: 8
  },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 14,
    backgroundColor: CARD,
    borderTopWidth: 1,
    borderTopColor: GOLD
  },
  navItem: {
    padding: 5
  },
  navText: {
    color: GOLD,
    fontSize: 12,
    fontWeight: 'bold'
  }
});
