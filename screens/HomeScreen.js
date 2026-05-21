import {
    useEffect,
    useState
} from 'react';


import {
    ActivityIndicator,
    Alert,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { SafeAreaView } from 'react-native-safe-area-context';

import axios from 'axios';

import SideMenu from '../components/SideMenu';

export default function HomeScreen({
    navigation
}) {

    const [countries, setCountries] =
        useState([]);

    const [filteredCountries,
        setFilteredCountries] =
        useState([]);

    const [search, setSearch] =
        useState('');

    const [loading, setLoading] =
        useState(true);

    const [menuVisible,
        setMenuVisible] =
        useState(false);

    useEffect(() => {
        loadCountries();
    }, []);

    const loadCountries = async () => {

        try {

            const response = await axios.get(
                'https://restcountries.com/v3.1/all?fields=name,flags,capital,capitalInfo,cca3,region,population'
            );

            if (
                response.data &&
                response.data.length > 0
            ) {

                setCountries(response.data);

                setFilteredCountries(
                    response.data
                );

            } else {

                Alert.alert(
                    'Error',
                    'No hay datos'
                );
            }

        } catch (error) {


            Alert.alert(
                'Error',
                'No se pudieron cargar países',
                [
                    {
                        text: 'Reintentar',
                        onPress: loadCountries
                    }
                ]
            );

        } finally {

            setLoading(false);
        }
    };

    const searchCountry = (text) => {

        setSearch(text);

        const filtered =
            countries.filter((country) =>

                country.name?.common
                    ?.toLowerCase()
                    .includes(
                        text.toLowerCase()
                    )
            );

        setFilteredCountries(filtered);
    };

    const filterByContinent =
        (continent) => {

            if (continent === 'Todos') {

                setFilteredCountries(
                    countries
                );

            } else {

                const filtered =
                    countries.filter(
                        (country) =>
                            country.region === continent
                    );

                setFilteredCountries(
                    filtered
                );
            }

            setMenuVisible(false);
        };

    if (loading) {

        return (

            <View style={styles.loading}>

                <ActivityIndicator
                    size="large"
                    color="#2563EB"
                />

                <Text>
                    Cargando países...
                </Text>

            </View>
        );
    }

    return (

        <SafeAreaView style={styles.container}>

            <View style={styles.header}>

                <TouchableOpacity
                    onPress={() =>
                        setMenuVisible(true)
                    }
                >

                    <Ionicons
                        name="menu"
                        size={34}
                        color="#1E3A8A"
                    />

                </TouchableOpacity>

                <Text style={styles.title}>
                    🌍 Conoce los paises
                </Text>

            </View>

            <View style={styles.searchContainer}>

                <Ionicons
                    name="search"
                    size={22}
                    color="#6B7280"
                />

                <TextInput
                    placeholder="Buscar país..."
                    value={search}
                    onChangeText={searchCountry}
                    style={styles.input}
                />

            </View>

            <FlatList

                data={filteredCountries}

                keyExtractor={(item, index) =>
                    item.cca3 || index.toString()
                }

                showsVerticalScrollIndicator={
                    false
                }

                renderItem={({ item }) => (

                    <TouchableOpacity

                        style={styles.card}

                        activeOpacity={0.8}

                        onPress={() =>
                            navigation.navigate(
                                'Detail',
                                { country: item }
                            )
                        }
                    >

                        <Image

                            source={{
                                uri: item.flags?.png
                            }}

                            style={styles.flag}
                        />

                        <View>

                            <Text style={styles.name}>
                                {item.name?.common ||
                                    'Sin nombre'}
                            </Text>

                            <Text style={styles.subtitle}>
                                {item.region}
                            </Text>

                            <Text style={styles.subtitle}>
                                👥 Población: {item.population?.toLocaleString()}
                            </Text>

                        </View>

                    </TouchableOpacity>
                )}
            />

            <SideMenu
                visible={menuVisible}
                onClose={() =>
                    setMenuVisible(false)
                }
                filterByContinent={
                    filterByContinent
                }
            />

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#EAF4FF'
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 20,
        paddingHorizontal: 10
    },

    title: {
        fontSize: 28,
        fontWeight: '900',
        color: '#0B3D91',
        letterSpacing: 0.5,
        fontFamily: 'System'
    },

    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 18,
        borderRadius: 25,
        marginBottom: 20,
        height: 55,
        borderWidth: 1,
        borderColor: '#BFD7FF'
    },

    input: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
        color: '#1E3A5F'
    },

    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 18,
        borderRadius: 22,
        marginBottom: 14,

        borderLeftWidth: 6,
        borderLeftColor: '#2E8B57',

        shadowColor: '#2E8B57',
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 3
    },

    flag: {
        width: 85,
        height: 60,
        marginRight: 15,
        borderRadius: 12
    },

    name: {
        fontSize: 19,
        fontWeight: '800',
        color: '#0B3D91',
        fontFamily: 'System'
    },

    subtitle: {
        color: '#4A6FA5',
        marginTop: 4,
        fontSize: 14
    },

    loading: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#EAF4FF'
    }
});