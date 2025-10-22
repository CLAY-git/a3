Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'*类别编码', width:147, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:50, allowBlank:false
		})}, field:{name:'fyj_product_type__fyj_type_code',type:'string'}},
	{col:{header:'*类别名称', width:159, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:50, allowBlank:false
		})}, field:{name:'fyj_product_type__fyj_type_name',type:'string'}},
	{col:{header:'级别', width:100, sortable:true, hidden:true, align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_product_type__fyj_type_level',type:'int'}},
	{col:{header:'父级编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_type__fyj_father_code',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, defaultval:'fun_getUserName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:70
		})}, field:{name:'fyj_product_type__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:136, sortable:true, defaultval:'fun_getDeptName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_product_type__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, defaultval:'fun_getToday()', align:'center',
		editable:false,
		editor:new Ext.form.DateField({
			format: 'Y-m-d',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_type__fyj_edit_date',type:'date'}},
	{col:{header:'说明', width:302, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_product_type__fyj_memo',type:'string'}},
	{col:{header:'是否处理导入', width:100, sortable:true, hidden:true, defaultval:'1'}, field:{name:'fyj_product_type__fyj_imp_state',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_type__fyj_type_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getDeptId()'}, field:{name:'fyj_product_type__fyj_edit_deptid',type:'string'}},
	{col:{header:'处理导入前id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_type__fyj_old_typeid',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getUserId()'}, field:{name:'fyj_product_type__fyj_edit_userid',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true}, field:{name:'fyj_product_type__fyj_modify_user',type:'string'}},
	{col:{header:'修改日期', width:140, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_type__fyj_modify_date',type:'date'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_type__fyj_modify_userid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_product_type'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}