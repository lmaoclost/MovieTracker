import React from 'react';
import { View, Image, Modal, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { styles } from './style'

interface ImageModalProps {
  visible: boolean;
  onClose: () => void;
  imageUrl: string;
}

export function ImageModal({ visible, onClose, imageUrl }: ImageModalProps) {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={onClose}
            >
              <Feather name="x" size={24} color="white" />
            </TouchableOpacity>
            <Image
              style={styles.modalImage}
              source={{ uri: imageUrl }}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};