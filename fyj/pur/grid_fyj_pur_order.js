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
		}}, field:{name:'fyj_pur_order__fyj_auditing',type:'string'}},
	{col:{header:'完成状态', width:129, sortable:true, align:'center',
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
		}}, field:{name:'fyj_pur_order__fyj_pur_state',type:'string'}},
	{col:{header:'采购单号', width:187, sortable:true}, field:{name:'fyj_pur_order__fyj_order_code',type:'string'}},
	{col:{header:'供应商编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_order__fyj_supplier_code',type:'string'}},
	{col:{header:'供应商名称', width:100, sortable:true}, field:{name:'fyj_pur_order__fyj_supplier_name',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'fyj_pur_order__fyj_sales_user',type:'string'}},
	{col:{header:'预计交货日期', width:192, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_pur_order__fyj_delivery_date',type:'date'}},
	{col:{header:'总金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(6)}, field:{name:'fyj_pur_order__fyj_total_money',type:'float'}},
	{col:{header:'未核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(6)}, field:{name:'fyj_pur_order__fyj_not_money',type:'float'}},
	{col:{header:'已核销金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(6)}, field:{name:'fyj_pur_order__fyj_yet_money',type:'float'}},
	{col:{header:'编辑人', width:100, sortable:true, defaultval:'fun_getUserName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:70
		})}, field:{name:'fyj_pur_order__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_pur_order__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:136, sortable:true, defaultval:'fun_getDeptName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_pur_order__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:227, sortable:true}, field:{name:'fyj_pur_order__fyj_memo',type:'string'}},
	{col:{header:'供应商id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_order__fyj_supplier_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_order__fyj_order_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getDeptId()'}, field:{name:'fyj_pur_order__fyj_edit_deptid',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getUserId()'}, field:{name:'fyj_pur_order__fyj_edit_userid',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_order__fyj_sales_userid',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_pur_order__fyj_modify_user',type:'string'}},
	{col:{header:'修改日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_pur_order__fyj_modify_date',type:'date'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_pur_order__fyj_modify_userid',type:'string'}},
	{col:{header:'提交时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_pur_order__fyj_before_audit_date',type:'date'}},
	{col:{header:'生效时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_pur_order__fyj_audit_date',type:'date'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_pur_order'
	};
	
	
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
		
	return new Jxstar.GridNode(config);
}