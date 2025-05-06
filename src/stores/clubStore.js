// import { defineStore } from 'pinia';
// import { ref } from 'vue';
// import { getClubMemberList } from '@/api/club';

// export const useClubStore = defineStore('club', () => {
//     const memberList = ref([]);
//     const hasFetchedMemberList = ref(false);

//     async function fetchMemberList() {
//         if (hasFetchedMemberList.value) return;

//         try {
//             const response = await getClubMemberList();
//             memberList.value = response.data?.data?.members || [];
//             hasFetchedMemberList.value = true;
//         } catch (error) {
//             console.error('Error fetching member list:', error);
//         }
//     }

//     return {
//         memberList,
//         fetchMemberList
//     };
// });

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { getClubMemberList, getClubInfo } from '@/api/club';

export const useClubStore = defineStore('club', () => {
    const memberList = ref([]);
    const clubInfo = ref(null);
    const hasFetchedMemberList = ref(false);
    const hasFetchedClubInfo = ref(false);
    async function fetchMemberList() {
        if (hasFetchedMemberList.value) return;

        try {
            const response = await getClubMemberList();
            memberList.value = response.data?.data?.members || [];
            hasFetchedMemberList.value = true;
        } catch (error) {
            console.error('Error fetching member list:', error);
        }
    }
    async function fetchClubInfo() {
        if (hasFetchedClubInfo.value) return;
        try {
            const response = await getClubInfo();
            clubInfo.value = response.data?.data || null;
            hasFetchedClubInfo.value = true;
        } catch (error) {
            console.error('Error fetching club info:', error);
        }
    }
    const isLeader = computed(() => {
        return clubInfo.value?.is_leader || clubInfo.value?.is_vice_leader;
    });

    return {
        memberList,
        clubInfo,
        isLeader,
        fetchMemberList,
        fetchClubInfo
    };
});
