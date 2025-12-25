import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  Image,
  TouchableOpacity,
} from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { issuesAPI } from '../services/api';

const IssueDetailScreen = ({ route, navigation }) => {
  const { issueId } = route.params;
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchIssue();
  }, []);

  const fetchIssue = async () => {
    try {
      const data = await issuesAPI.getIssue(issueId);
      setIssue(data);
    } catch (error) {
      console.error('Error fetching issue:', error);
      Alert.alert('Error', 'Failed to load issue details');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (newStatus) => {
    try {
      await issuesAPI.updateIssue(issueId, { status: newStatus });
      Alert.alert('Success', 'Issue status updated');
      fetchIssue();
    } catch (error) {
      console.error('Error updating issue:', error);
      Alert.alert('Error', 'Failed to update status');
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Issue',
      'Are you sure you want to delete this issue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await issuesAPI.deleteIssue(issueId);
              Alert.alert('Success', 'Issue deleted');
              navigation.goBack();
            } catch (error) {
              console.error('Error deleting issue:', error);
              Alert.alert('Error', 'Failed to delete issue');
            }
          },
        },
      ]
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open':
        return '#ff6b6b';
      case 'In Progress':
        return '#ffa500';
      case 'Resolved':
        return '#4caf50';
      default:
        return '#666';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!issue) {
    return null;
  }

  const isOwner = user?._id === issue.user?._id;
  const isAdmin = user?.role === 'admin';

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.statusContainer}>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(issue.status) }]}>
            <Text style={styles.statusText}>{issue.status}</Text>
          </View>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{issue.category}</Text>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{issue.title}</Text>
        
        <View style={styles.metaContainer}>
          <Text style={styles.metaText}>Reported by: {issue.user?.name}</Text>
          <Text style={styles.metaText}>{formatDate(issue.createdAt)}</Text>
        </View>

        {issue.location && (
          <View style={styles.locationContainer}>
            <Text style={styles.locationText}>📍 {issue.location}</Text>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{issue.description}</Text>
        </View>

        {issue.photo && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Photo</Text>
            <Image
              source={{ uri: `http://192.168.1.100:5000/uploads/${issue.photo}` }}
              style={styles.photo}
              resizeMode="cover"
            />
          </View>
        )}

        {issue.remarks && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Admin Remarks</Text>
            <Text style={styles.remarks}>{issue.remarks}</Text>
          </View>
        )}

        {(isAdmin || isOwner) && issue.status !== 'Resolved' && (
          <View style={styles.actionsContainer}>
            <Text style={styles.sectionTitle}>Actions</Text>
            
            {isAdmin && issue.status === 'Open' && (
              <TouchableOpacity
                style={[styles.actionButton, styles.progressButton]}
                onPress={() => handleUpdateStatus('In Progress')}
              >
                <Text style={styles.actionButtonText}>Mark as In Progress</Text>
              </TouchableOpacity>
            )}

            {isAdmin && issue.status === 'In Progress' && (
              <TouchableOpacity
                style={[styles.actionButton, styles.resolveButton]}
                onPress={() => handleUpdateStatus('Resolved')}
              >
                <Text style={styles.actionButtonText}>Mark as Resolved</Text>
              </TouchableOpacity>
            )}

            {isOwner && (
              <TouchableOpacity
                style={[styles.actionButton, styles.deleteButton]}
                onPress={handleDelete}
              >
                <Text style={styles.actionButtonText}>Delete Issue</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  statusContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  statusText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  categoryBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: '#007AFF',
  },
  categoryText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  metaContainer: {
    marginBottom: 16,
  },
  metaText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  locationContainer: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  locationText: {
    fontSize: 14,
    color: '#333',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  photo: {
    width: '100%',
    height: 300,
    borderRadius: 12,
  },
  remarks: {
    fontSize: 16,
    color: '#666',
    fontStyle: 'italic',
    backgroundColor: '#fff9e6',
    padding: 12,
    borderRadius: 8,
  },
  actionsContainer: {
    marginTop: 8,
  },
  actionButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  progressButton: {
    backgroundColor: '#ffa500',
  },
  resolveButton: {
    backgroundColor: '#4caf50',
  },
  deleteButton: {
    backgroundColor: '#ff3b30',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default IssueDetailScreen;
