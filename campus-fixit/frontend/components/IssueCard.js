import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const IssueCard = ({ issue, onPress }) => {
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

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Electrical':
        return '#2196F3';
      case 'Water':
        return '#00BCD4';
      case 'Internet':
        return '#9C27B0';
      case 'Infrastructure':
        return '#FF5722';
      default:
        return '#666';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>{issue.title}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(issue.status) }]}>
          <Text style={styles.statusText}>{issue.status}</Text>
        </View>
      </View>
      
      <Text style={styles.description} numberOfLines={2}>{issue.description}</Text>
      
      <View style={styles.footer}>
        <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(issue.category) }]}>
          <Text style={styles.categoryText}>{issue.category}</Text>
        </View>
        <Text style={styles.date}>{formatDate(issue.createdAt)}</Text>
      </View>
      
      {issue.location && (
        <Text style={styles.location}>📍 {issue.location}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  categoryText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  date: {
    fontSize: 12,
    color: '#999',
  },
  location: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
  },
});

export default IssueCard;
