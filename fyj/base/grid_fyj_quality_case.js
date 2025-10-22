Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_check_type = Jxstar.findComboData('fyj_check_type');
	var Datafyj_spot_check_type = Jxstar.findComboData('fyj_spot_check_type');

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
		}}, field:{name:'fyj_quality_case__fyj_auditing',type:'string'}},
	{col:{header:'方案编码', width:171, sortable:true}, field:{name:'fyj_quality_case__fyj_case_code',type:'string'}},
	{col:{header:'方案名称', width:176, sortable:true}, field:{name:'fyj_quality_case__fyj_case_name',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true}, field:{name:'fyj_quality_case__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_quality_case__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:145, sortable:true}, field:{name:'fyj_quality_case__fyj_edit_dept',type:'string'}},
	{col:{header:'检验类型', width:100, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_check_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_check_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_check_type.length; i++) {
				if (Datafyj_check_type[i][0] == value)
					return Datafyj_check_type[i][1];
			}
		}}, field:{name:'fyj_quality_case__fyj_check_type',type:'string'}},
	{col:{header:'抽检方式', width:100, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_spot_check_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_spot_check_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_spot_check_type.length; i++) {
				if (Datafyj_spot_check_type[i][0] == value)
					return Datafyj_spot_check_type[i][1];
			}
		}}, field:{name:'fyj_quality_case__fyj_spot_check_type',type:'string'}},
	{col:{header:'抽检数量', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_case__fyj_spot_check_num',type:'float'}},
	{col:{header:'抽检比率%', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_quality_case__fyj_spot_check_rate',type:'float'}},
	{col:{header:'备注', width:291, sortable:true}, field:{name:'fyj_quality_case__fyj_memo',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_case__fyj_case_id',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_case__fyj_edit_userid',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_case__fyj_edit_deptid',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true, hidden:true}, field:{name:'fyj_quality_case__fyj_modify_user',type:'string'}},
	{col:{header:'修改日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_quality_case__fyj_modify_date',type:'date'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_quality_case__fyj_modify_userid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'fyj_quality_case'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}