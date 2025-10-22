config.eventcfg = {
	createEntrustIn: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_in';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=fyj_entrust_order&eventcode=createEntrustIn';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('fyj_entrust_order__fyj_order_id');
			var auditing = records[i].get('fyj_entrust_order__fyj_auditing');
			if(auditing!='1' && auditing!='3'){
				JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
				return ;
			}
            var state = records[i].get('fyj_entrust_order__fyj_entrust_state');
            if (state == '2') {
                JxHint.alert(jx.project.tip135); //已完成的不允许生成委外入库单
                return false;
            }
            if (state == '3') {
                JxHint.alert(jx.project.tip136); //已取消的不允许生成委外入库单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    createEntrustBack: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_back';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };

        //发送请求
        var params = 'funid=fyj_entrust_order&eventcode=createEntrustBack';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('fyj_entrust_order__fyj_order_id');
			var auditing = records[i].get('fyj_entrust_order__fyj_auditing');
			if(auditing!='1' && auditing!='3'){
				JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
				return ;
			}
            var state = records[i].get('fyj_entrust_order__fyj_entrust_state');
            if (state == '3') {
                JxHint.alert(jx.project.tip137); //已取消的不允许生成委外退货单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    createEtMatOut: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_mat_out';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        var params = 'funid=fyj_entrust_order&eventcode=createEtMatOut';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('fyj_entrust_order__fyj_order_id');
			var auditing = records[i].get('fyj_entrust_order__fyj_auditing');
			if(auditing!='1' && auditing!='3'){
				JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
				return ;
			}
            var state = records[i].get('fyj_entrust_order__fyj_out_state');
            if (state == '2') {
                JxHint.alert(jx.project.tip138); //已完成的不允许生成委外物料出库单
                return false;
            }
            if (state == '3') {
                JxHint.alert(jx.project.tip139); //已取消的不允许生成委外物料出库单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    },
    createEtMatBack: function () {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
        if (!JxUtil.selected(records))
            return;
        var endcall = function (data) {
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_mat_back';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };

        //发送请求
        var params = 'funid=fyj_entrust_order&eventcode=createEtMatBack';
        for (var i = 0; i < records.length; i++) {
            params += '&keyid=' + records[i].get('fyj_entrust_order__fyj_order_id');
			var auditing = records[i].get('fyj_entrust_order__fyj_auditing');
			if(auditing!='1' && auditing!='3'){
				JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
				return ;
			}
            var state = records[i].get('fyj_entrust_order__fyj_out_state');
            if (state == '3') {
                JxHint.alert(jx.project.tip140); //已取消的不允许生成委外物料退货单
                return false;
            }
        }
        Request.postRequest(params, endcall);
    }
}