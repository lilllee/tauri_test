
export default {
    name: 'User',
    data() {
        return {
          activePassCount: 100,
          seatUsageRate: "20%"
        }
      },
    mounted() {
        // 좌석 사용률, 활성 패스, 현재 등록된 회원수 조회
        this.getSeatUsageRate()
        this.getActivePass()
    },
    methods: {
        getSeatUsageRate() {
            console.log('getSeatUsageRate')
        },
        getActivePass() {
            console.log('getActivePass')
        },
    }
}

