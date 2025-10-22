Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');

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
		}}, field:{name:'fyj_other_account_flow__fyj_auditing',type:'string'}},
	{col:{header:'收款单号', width:154, sortable:true}, field:{name:'fyj_other_account_flow__fyj_flow_code',type:'string'}},
	{col:{header:'业务员', width:100, sortable:true}, field:{name:'fyj_other_account_flow__fyj_sales_user',type:'string'}},
	{col:{header:'资金账户', width:112, sortable:true}, field:{name:'fyj_other_account_flow__fyj_account_name',type:'string'}},
	{col:{header:'资金账户编码', width:113, sortable:true}, field:{name:'fyj_other_account_flow__fyj_account_code',type:'string'}},
	{col:{header:'收款日期', width:117, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_other_account_flow__fyj_flow_date',type:'date'}},
	{col:{header:'收款金额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_other_account_flow__fyj_receipt_money',type:'float'}},
	{col:{header:'摘要', width:196, sortable:true}, field:{name:'fyj_other_account_flow__fyj_summary',type:'string'}},
	{col:{header:'编辑人', width:114, sortable:true, defaultval:'fun_getUserName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:70
		})}, field:{name:'fyj_other_account_flow__fyj_edit_user',type:'string'}},
	{col:{header:'*编辑日期', width:120, sortable:true, defaultval:'fun_getToday()', align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.DateField({
			format: 'Y-m-d', allowBlank:false,
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_other_account_flow__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:122, sortable:true, defaultval:'fun_getDeptName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_other_account_flow__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:202, sortable:true}, field:{name:'fyj_other_account_flow__fyj_memo',type:'string'}},
	{col:{header:'生效时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_other_account_flow__fyj_audit_date',type:'date'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_other_account_flow__fyj_modify_user',type:'string'}},
	{col:{header:'修改时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_other_account_flow__fyj_modify_date',type:'date'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getUserId()'}, field:{name:'fyj_other_account_flow__fyj_edit_userid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_other_account_flow__fyj_flow_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getDeptId()'}, field:{name:'fyj_other_account_flow__fyj_edit_deptid',type:'string'}},
	{col:{header:'资金账户id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_other_account_flow__fyj_account_id',type:'string'}},
	{col:{header:'业务员id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_other_account_flow__fyj_sales_userid',type:'string'}},
	{col:{header:'提交时间', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_other_account_flow__fyj_before_audit_date',type:'date'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_other_account_flow'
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
            var params = 'funid=fyj_other_account_flow&eventcode=revokeOrder';
            for (var i = 0; i < records.length; i++) { 
                params += '&keyid='+records[i].get('fyj_other_account_flow__fyj_flow_id'); 
                var auditing = records[i].get('fyj_other_account_flow__fyj_auditing');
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
    }
}
		
	return new Jxstar.GridNode(config);
}