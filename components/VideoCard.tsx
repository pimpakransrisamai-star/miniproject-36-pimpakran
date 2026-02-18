import { MoreVertical } from 'lucide-react-native';
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface VideoCardProps{
    thumbnail: string;
    duration : string;
    title : string;
    channel: string;
    avatar : string;
    views : string;
    time: string;
}

const VideoCard: React.FC<VideoCardProps> = ({
    thumbnail, duration, title, channel, avatar, views, time
}) => {
    return (
        <View style={styles.Container}>
            <View>
                <Image source={{ uri: thumbnail}} style={styles.thumbnail}/>
                <View style={styles.durationBadge}>
                    <Text style={styles.durationText}>{duration}</Text>
                </View>
            </View>

            <View style={styles.detailsRow}>
                <Image source={{ uri: avatar}} style={styles.avatar}/>
                <View style={styles.textContainer}>
                    <Text style={styles.title} numberOfLines={2}>{title}</Text>
                    <Text style={styles.metaData}>{channel} . การดู  {views} . {time}</Text>
                </View>
                <TouchableOpacity>
                    <MoreVertical color="white" size={20}/>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    Container: {marginBottom : 24},
    thumbnail: { width : '100%', height: 210, backgroundColor: '#222'},
    durationBadge: {position:'absolute', bottom: 8, right: 8,backgroundColor: 'rgba(0,0,0,0,8)', paddingHorizontal: 4, borderRadius:4},
    durationText: {color: 'white', fontSize: 12},
    detailsRow: {flexDirection: 'row', padding : 12},
    avatar : {width: 36, height: 36, borderRadius: 18, backgroundColor: '#333'},
    textContainer: {flex: 1,marginLeft: 12, paddingRight: 8},
    title: { color: 'white', fontSize: 14, fontWeight: '500', lineHeight: 20},
    metaData: {color: '#aaa', fontSize: 12, marginTop: 4},
})

export default VideoCard;