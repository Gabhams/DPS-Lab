import {
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function SideMenu({
    visible,
    onClose,
    filterByContinent
}) {

    const continents = [
        'Todos',
        'Africa',
        'Americas',
        'Asia',
        'Europe',
        'Oceania'
    ];

    return (

        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
        >

            <View style={styles.modalContainer}>

                <View style={styles.menu}>

                    <Text style={styles.menuTitle}>
                        Continentes
                    </Text>

                    {
                        continents.map(
                            (continent) => (

                                <TouchableOpacity

                                    key={continent}

                                    style={styles.menuItem}

                                    onPress={() =>
                                        filterByContinent(
                                            continent
                                        )
                                    }
                                >

                                    <Text style={styles.menuText}>
                                        {continent}
                                    </Text>

                                </TouchableOpacity>
                            )
                        )
                    }

                    <TouchableOpacity
                        onPress={onClose}
                    >

                        <Text style={styles.close}>
                            Cerrar
                        </Text>

                    </TouchableOpacity>

                </View>

            </View>

        </Modal>
    );
}

const styles = StyleSheet.create({

    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(17, 60, 134, 0.5)',
        justifyContent: 'flex-start'
    },

    menu: {
        width: 280,
        height: '100%',
        backgroundColor: '#9db6e1',
        padding: 25
    },

    menuTitle: {
        fontSize: 26,
        fontWeight: '900',
        marginBottom: 30,
        color: '#f9f9f9'
    },

    menuItem: {
        paddingVertical: 18,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.2)'
    },

    menuText: {
        fontSize: 18,
        color: '#122e4d',
        fontWeight: '600'
    },

    close: {
        marginTop: 35,
        color: '#1f1809', 
        fontSize: 18,
        fontWeight: '800'
    }
});