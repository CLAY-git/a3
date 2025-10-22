Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_account_type = Jxstar.findComboData('fyj_account_type');

	var cols = [
	{col:{header:'账号编码', width:163, sortable:true}, field:{name:'fyj_funds_account__fyj_account_code',type:'string'}},
	{col:{header:'账号名称', width:243, sortable:true}, field:{name:'fyj_funds_account__fyj_account_name',type:'string'}},
	{col:{header:'账号类型', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_account_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_account_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_account_type.length; i++) {
				if (Datafyj_account_type[i][0] == value)
					return Datafyj_account_type[i][1];
			}
		}}, field:{name:'fyj_funds_account__fyj_account_type',type:'string'}},
	{col:{header:'余额', width:100, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_funds_account__fyj_balance',type:'float'}},
	{col:{header:'备注', width:234, sortable:true}, field:{name:'fyj_funds_account__fyj_memo',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, hidden:true}, field:{name:'fyj_funds_account__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_funds_account__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, hidden:true}, field:{name:'fyj_funds_account__fyj_edit_dept',type:'string'}},
	{col:{header:'状态', width:100, sortable:true, hidden:true}, field:{name:'fyj_funds_account__fyj_auditing',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_funds_account__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_funds_account__fyj_edit_deptid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_funds_account__fyj_account_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_funds_account_show'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}