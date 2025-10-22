Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_pur_state = Jxstar.findComboData('fyj_pur_state');

	var cols = [
	{col:{header:'状态', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataaudit
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataaudit[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataaudit.length; i++) {
				if (Dataaudit[i][0] == value)
					return Dataaudit[i][1];
			}
		}}, field:{name:'fyj_entrust_order__fyj_auditing',type:'string'}},
	{col:{header:'委外状态', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pur_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pur_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pur_state.length; i++) {
				if (Datafyj_pur_state[i][0] == value)
					return Datafyj_pur_state[i][1];
			}
		}}, field:{name:'fyj_entrust_order__fyj_entrust_state',type:'string'}},
	{col:{header:'物料出库状态', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pur_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pur_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pur_state.length; i++) {
				if (Datafyj_pur_state[i][0] == value)
					return Datafyj_pur_state[i][1];
			}
		}}, field:{name:'fyj_entrust_order__fyj_out_state',type:'string'}},
	{col:{header:'委外单号', width:159, sortable:true}, field:{name:'fyj_entrust_order__fyj_order_code',type:'string'}},
	{col:{header:'供应商名称', width:142, sortable:true}, field:{name:'fyj_entrust_order__fyj_supplier_name',type:'string'}},
	{col:{header:'预计交货日期', width:122, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_entrust_order__fyj_delivery_date',type:'date'}},
	{col:{header:'经手人', width:100, sortable:true}, field:{name:'fyj_entrust_order__fyj_sales_user',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_entrust_order__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_entrust_order__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true}, field:{name:'fyj_entrust_order__fyj_edit_dept',type:'string'}},
	{col:{header:'供应商编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_entrust_order__fyj_supplier_code',type:'string'}},
	{col:{header:'总金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order__fyj_total_money',type:'float'}},
	{col:{header:'已核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order__fyj_yet_money',type:'float'}},
	{col:{header:'未核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_entrust_order__fyj_not_money',type:'float'}},
	{col:{header:'备注', width:213, sortable:true}, field:{name:'fyj_entrust_order__fyj_memo',type:'string'}},
	{col:{header:'经手人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_order__fyj_sales_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_order__fyj_edit_deptid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_order__fyj_order_id',type:'string'}},
	{col:{header:'供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_order__fyj_supplier_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_entrust_order__fyj_edit_userid',type:'string'}},
	{col:{header:'生效时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_entrust_order__fyj_audit_date',type:'date'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_entrust_order__fyj_modify_user',type:'string'}},
	{col:{header:'修改日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_entrust_order__fyj_modify_date',type:'date'}},
	{col:{header:'提交时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_entrust_order__fyj_before_audit_date',type:'date'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_entrust_order'
	};
	
	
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
		
	return new Jxstar.GridNode(config);
}