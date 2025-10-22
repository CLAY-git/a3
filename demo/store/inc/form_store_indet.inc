config.eventcfg = {
	//初始化页面数据
	initOther : function() {
		var subform = this.form;

        var subgrid = subform.myGrid;
        if (subgrid) {
            var pform = JxUtil.getParentForm(subgrid);
            if (pform) {
            	var incode = pform.get('store_in__in_code');
            	alert('incode='+incode);
            }
        }
    }
}