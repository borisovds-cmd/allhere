import { useQuery } from '@tanstack/react-query';
import { getGroupsApi } from '@/api/groupsApi';
import StudentInterface from '@/types/StudentInterface';
import { getStudentsApi } from '@/api/studentsApi';

interface GroupsHookInterface {
  students: StudentInterface[];
}

const useStudents = (): GroupsHookInterface => {
  // const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ['students'],
    queryFn: () => getStudentsApi(),
    enabled: false,
  });

  return {
    students: data ?? [],
  };
};

export default useStudents;
