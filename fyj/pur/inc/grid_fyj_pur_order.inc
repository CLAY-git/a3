config.eventcfg = { 
	revokeOrder: function(){
        var self = this; 
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records)) return;
        var hdcall = function(){
            var endcall = function(data) {
                self.grid.getStore().reload();
            };
            //发送请求
            var params = 'funid=fyj_pur_order&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) { 
                params += '&keyid='+records[i].get('fyj_pur_order__fyj_order_id'); 
                var auditing = records[i].get('fyj_pur_order__fyj_auditing');
                if(auditing!='3'){
                    JxHint.alert(jx.project.notcheck);//该单据未审核，不能执行
                    return ;
                }
            }
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint,jx.project.checktip, function(btn) {//确定撤回当前记录吗
            if (btn == 'yes') hdcall();
        });      
    },
    createPurIn: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_pur_in';
                var pageParam = {
                    //pageType: 'form',
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                    // showType: 'grid'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=fyj_pur_order&eventcode=createPurIn';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('fyj_pur_order__fyj_order_id');
			var auditing = records[i].get('fyj_pur_order__fyj_auditing');
			if(auditing!='1' && auditing!='3'){
				JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
				return ;
			}
            var state = records[i].get('fyj_pur_order__fyj_pur_state');
            if (state == '2') {
                JxHint.alert(jx.project.tip12); //已完成的不允许生成入库单
                return false;
            }
            if (state == '3') {
                JxHint.alert(jx.project.tip13); //已取消的不允许生成入库单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    createPurBack: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var back_where_sql = data.back_where_sql;
            //有生成退货单,打开退货单页面
            if (back_where_sql && back_where_sql != '') {
                var nodeId = 'fyj_pur_back';
                var pageParam = {
                    whereSql: back_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };

        //发送请求
        var params = 'funid=fyj_pur_order&eventcode=createPurBack';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('fyj_pur_order__fyj_order_id');
			var auditing = records[i].get('fyj_pur_order__fyj_auditing');
			if(auditing!='1' && auditing!='3'){
				JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
				return ;
			}
            var state = records[i].get('fyj_pur_order__fyj_pur_state');
            if (state == '3') {
                JxHint.alert(jx.project.tip14); //已取消的不允许生成退货单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    sendEmail: function(){
        var self = this
        var records = this.grid.getSelectionModel().getSelections();
		if (!JxUtil.selectone(records)) return;	 // 单选 //funid=pur_order&reportId=jxstar-680-1069
        var endparams = "funid=fyj_pur_order&eventcode=sendEmail&keyid="+records[0].get('fyj_pur_order__fyj_order_id')+"&funId=fyj_pur_order";
        console.log(endparams);
        Request.postRequest(endparams, null);
    }    
}
