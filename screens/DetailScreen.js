import {
    useEffect,
    useState
} from 'react';

import {
    ActivityIndicator,
    Alert,
    Image,
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import MapView, {
    Marker
} from 'react-native-maps';

import axios from 'axios';

const API_KEY = process.env.EXPO_PUBLIC_WEATHER_KEY;

export default function DetailScreen({
    route
}) {

    const country =
        route.params?.country;

    if (!country) {

        return (

            <View style={styles.loading}>

                <Text>
                    No se encontró información del país
                </Text>

            </View>
        );
    }

    const capital =
        country.capital?.[0] || 'Sin capital';

    const lat =
        country.capitalInfo?.latlng?.[0];

    const lon =
        country.capitalInfo?.latlng?.[1];

    const [weather, setWeather] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState(false);

    useEffect(() => {
        loadWeather();
    }, []);

    const loadWeather = async () => {

        try {

            if (lat == null || lon == null) {

                Alert.alert(
                    'Error',
                    'Este país no tiene coordenadas'
                );

                setLoading(false);

                return;
            }

            const response =
                await axios.get(

                    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`

                );


            if (
                !response.data ||
                !response.data.main ||
                !response.data.weather ||
                !response.data.wind
            ) {

                setError(true);

                Alert.alert(
                    'Error',
                    'Datos del clima inválidos'
                );

                setLoading(false);

                return;
            }

            setWeather(response.data);;

        } catch (error) {

            setError(true);

            Alert.alert(
                'Error',
                'No se pudo cargar clima'
            );

        } finally {

            setLoading(false);
        }
    };

    const openMaps = () => {

        if (lat == null || lon == null) {

            Alert.alert(
                'Error',
                'No hay coordenadas disponibles'
            );

            return;
        }

        const url =

            `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;

        Linking.openURL(url);
    };

    return (

        <SafeAreaView style={{ flex: 1 }}>

            <ScrollView style={styles.container}>

                <Image
                    source={{
                        uri: country.flags?.png
                    }}
                    style={styles.bigFlag}
                />

                <View style={styles.content}>

                    <Text style={styles.title}>
                        {country.name?.common}
                    </Text>

                    <Text style={styles.capital}>
                        📍 Capital: {capital}
                    </Text>

                    <Text style={styles.capital}>
                        👥 Población: {country.population?.toLocaleString()}
                    </Text>

                    {
                        lat != null && lon != null ? (

                            <MapView

                                style={styles.map}

                                initialRegion={{
                                    latitude: lat,
                                    longitude: lon,
                                    latitudeDelta: 0.5,
                                    longitudeDelta: 0.5,
                                }}
                            >

                                <Marker
                                    coordinate={{
                                        latitude: lat,
                                        longitude: lon
                                    }}

                                    title={capital}
                                />

                            </MapView>

                        ) : (

                            <Text>
                                No hay coordenadas
                            </Text>
                        )

                    }

                    <TouchableOpacity
                        style={styles.button}
                        onPress={openMaps}
                    >

                        <Text style={styles.buttonText}>
                            Abrir Google Maps
                        </Text>

                    </TouchableOpacity>

                    {
                        loading ? (

                            <ActivityIndicator
                                size="large"
                                color="#2563EB"
                            />

                        ) : weather ? (

                            <View style={styles.weatherCard}>

                                <Text>
                                    🌡 Temperatura:
                                    {weather.main?.temp}°C
                                </Text>

                                <Text>
                                    ☁ Clima:
                                    {weather.weather?.[0]?.description}
                                </Text>

                                <Text>
                                    💧 Humedad:
                                    {weather.main?.humidity}%
                                </Text>

                                <Text>
                                    🌬 Viento:
                                    {weather.wind?.speed} m/s
                                </Text>

                            </View>

                        ) : (

                            <View style={{ marginTop: 10, alignItems: 'center' }}>

                                <Text style={{ marginBottom: 10 }}>
                                    No se pudo obtener información climática
                                </Text>

                                <TouchableOpacity
                                    style={styles.retryButton}
                                    onPress={loadWeather}
                                >

                                    <Text style={styles.retryText}>
                                        Reintentar
                                    </Text>

                                </TouchableOpacity>

                            </View>
                        )
                    }

                </View>

            </ScrollView>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#DFF3FF'
    },

    bigFlag: {
        width: '100%',
        height: 250
    },

    content: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 35,
        borderTopRightRadius: 35,
        marginTop: -25,
        padding: 22,
        paddingBottom: 40
    },

    title: {
        fontSize: 34,
        fontWeight: '900',
        color: '#0B3D91'
    },

    capital: {
        fontSize: 18,
        color: '#2E8B57',
        marginTop: 8,
        marginBottom: 20,
        fontWeight: '600'
    },

    map: {
        width: '100%',
        height: 280,
        borderRadius: 22,
        marginTop: 10,
        borderWidth: 2,
        borderColor: '#BFD7FF'
    },

    button: {
        backgroundColor: '#2E8B57',
        paddingVertical: 15,
        borderRadius: 20,
        marginVertical: 20,
        alignItems: 'center',

        shadowColor: '#2E8B57',
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5
    },

    buttonText: {
        color: '#FFFFFF',
        fontWeight: '800',
        fontSize: 16
    },

    weatherCard: {
        backgroundColor: '#F5FAFF',
        padding: 20,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: '#BFD7FF'
    },

    weatherText: {
        color: '#0B3D91',
        fontSize: 16,
        marginBottom: 8,
        fontWeight: '600'
    },

    retryButton: {
        backgroundColor: '#2563EB',
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 15,
        marginTop: 10
    },

    retryText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 15
    }
});