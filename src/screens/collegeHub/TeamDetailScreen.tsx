import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MessageCircle } from 'lucide-react-native';
import { useThemeStore } from '../../stores/themeStore';
import { teamsApi } from '../../services/teamsApi';
import { Team, TeamJoinRequest } from '../../types/api';
import { useAuthStore } from '../../stores/authStore';
import { useToastStore } from '../../stores/toastStore';

interface TeamDetailScreenProps {
  route: { params: { teamId: string } };
  navigation: any;
}

const TeamDetailScreen: React.FC<TeamDetailScreenProps> = ({ route, navigation }) => {
  const { teamId } = route.params;
  const { isDarkMode } = useThemeStore();
  const { user } = useAuthStore();
  const { push } = useToastStore();

  const [team, setTeam] = useState<Team | null>(null);
  const [requests, setRequests] = useState<TeamJoinRequest[]>([]);
  const [message, setMessage] = useState('I can help with backend and deployment.');

  const load = useCallback(async () => {
    const detail = await teamsApi.detail(teamId);
    setTeam(detail);

    try {
      const requestList = await teamsApi.listJoinRequests(teamId, 'pending');
      setRequests(requestList.requests);
    } catch {
      setRequests([]);
    }
  }, [teamId]);

  useEffect(() => {
    load().catch(() => undefined);
  }, [load]);

  const onRequestJoin = async () => {
    try {
      await teamsApi.createJoinRequest(teamId, message);
      push({ type: 'success', title: 'Request sent', description: 'Your join request is pending review.' });
    } catch (error) {
      push({ type: 'error', title: 'Could not send request', description: error instanceof Error ? error.message : 'Try again' });
    }
  };

  const onReview = async (requestId: string, action: 'accept' | 'reject') => {
    try {
      await teamsApi.reviewJoinRequest(requestId, action);
      await load();
      push({ type: 'success', title: `Request ${action}ed`, description: 'Team requests updated.' });
    } catch (error) {
      push({ type: 'error', title: 'Could not update request', description: error instanceof Error ? error.message : 'Try again' });
    }
  };

  const onDeleteTeam = async () => {
    try {
      await teamsApi.remove(teamId);
      push({ type: 'info', title: 'Team deleted', description: 'Your team has been removed.' });
      navigation.goBack();
    } catch (error) {
      push({ type: 'error', title: 'Could not delete team', description: error instanceof Error ? error.message : 'Try again' });
    }
  };

  if (!team) {
    return (
      <SafeAreaView className={`flex-1 items-center justify-center ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f4f7fc]'}`}>
        <Text className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>Loading team...</Text>
      </SafeAreaView>
    );
  }

  const leaderId = typeof team.leader === 'string' ? team.leader : team.leader?._id;
  const currentUserId = user?._id || user?.id;
  const isLeader = Boolean(currentUserId && leaderId && currentUserId === leaderId);
  const isMember = team.members.some((member) => {
    if (typeof member === 'string') {
      return member === currentUserId;
    }

    return member?._id === currentUserId || member?.id === currentUserId;
  });

  const canOpenChat = isLeader || isMember;

  const openTeamChat = () => {
    navigation.navigate('Chat', {
      teamId,
      teamName: team.name,
      hackathonTitle: team.hackathon.title,
    });
  };

  return (
    <SafeAreaView className={`flex-1 ${isDarkMode ? 'bg-[#0d1323]' : 'bg-[#f4f7fc]'}`} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 120 }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-blue-600 font-bold">Back</Text>
        </TouchableOpacity>

        <Text className={`mt-4 text-3xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{team.name}</Text>
        <Text className={`mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>{team.hackathon.title}</Text>
        <Text className={`mt-3 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{team.description || 'No description provided.'}</Text>

        <View className={`mt-5 rounded-2xl p-4 ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}>
          <Text className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
            Members {team.members.length}/{team.maxMembers}
          </Text>
          <Text className={`mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            {team.openForRequests ? 'Open for requests' : 'Closed for requests'}
          </Text>
          <Text className={`mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Tags: {team.tags.join(', ') || 'None'}
          </Text>
        </View>

        {canOpenChat && (
          <TouchableOpacity
            onPress={openTeamChat}
            className="mt-5 flex-row items-center justify-center rounded-2xl h-12 bg-blue-600"
          >
            <MessageCircle size={18} color="#ffffff" />
            <Text className="ml-2 text-white font-bold">Open Team Chat</Text>
          </TouchableOpacity>
        )}

        {!isLeader && team.openForRequests && (
          <View className={`mt-5 rounded-2xl p-4 ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}>
            <Text className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>Join Request</Text>
            <TextInput
              value={message}
              onChangeText={setMessage}
              multiline
              className={`mt-2 rounded-xl h-24 px-3 py-2 ${isDarkMode ? 'bg-[#0d1323] text-white' : 'bg-[#f1f5f9] text-slate-900'}`}
            />
            <TouchableOpacity onPress={onRequestJoin} className="mt-3 bg-blue-600 rounded-xl h-11 items-center justify-center">
              <Text className="text-white font-bold">Send Request</Text>
            </TouchableOpacity>
          </View>
        )}

        {isLeader && (
          <View className={`mt-5 rounded-2xl p-4 ${isDarkMode ? 'bg-[#16213a]' : 'bg-white'}`}>
            <Text className={`font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>Pending Requests</Text>
            {requests.map((req) => (
              <View key={req._id} className="mt-3">
                <Text className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>{req.message}</Text>
                <View className="mt-2 flex-row gap-3">
                  <TouchableOpacity onPress={() => onReview(req._id, 'accept')} className="bg-emerald-600 rounded-lg px-3 py-2">
                    <Text className="text-white font-bold">Accept</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => onReview(req._id, 'reject')} className="bg-rose-600 rounded-lg px-3 py-2">
                    <Text className="text-white font-bold">Reject</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
            {requests.length === 0 && (
              <Text className={`mt-3 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>No pending requests.</Text>
            )}
          </View>
        )}

        {isLeader && (
          <TouchableOpacity onPress={onDeleteTeam} className="mt-6 bg-rose-600 rounded-xl h-12 items-center justify-center">
            <Text className="text-white font-bold">Delete Team</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default TeamDetailScreen;
